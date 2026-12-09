import { saveSettingsDebounced } from '../../../../script.js';
import {
    BUILTIN_PACK_IDS,
    DEFAULT_REGION_SETTINGS,
    DEFAULT_SETTINGS,
    FA_UTILITY_CLASSES,
    PACK_FAMILIES,
    PACK_STYLE_LABELS,
    PRESET_REGIONS,
    SETTINGS_KEY,
    TOPBAR_LABELS,
} from './src/constants.js';
import { applyIconPackStyle, resolvePackIcons } from './src/css-engine.js';
import {
    exportPackAsJson,
    getAllPacks,
    getPackById,
    sanitizeSvgMarkup,
    validateImportedPack,
} from './src/pack-manager.js';
import { scanPageIcons } from './src/scanner.js';

const EXTENSION_BASE_URL = new URL('.', import.meta.url).href;
const LOCAL_MANIFEST_URL = new URL('./manifest.json', import.meta.url).href;
const REMOTE_MANIFEST_URL = 'https://raw.githubusercontent.com/shuoshuo1234/st-icon-pack/main/manifest.json';
const PREVIEW_ICON_KEYS = ['fa-gear', 'fa-paper-plane', 'fa-play', 'fa-star'];

let lastScanResult = null;
let excludeDebounceTimer = null;

/**
 * Retrieve or initialize extension settings inside SillyTavern's `extensionSettings`.
 */
function getSettings() {
    const context = SillyTavern.getContext();
    const store = context.extensionSettings;

    if (!store[SETTINGS_KEY] || typeof store[SETTINGS_KEY] !== 'object') {
        store[SETTINGS_KEY] = structuredClone(DEFAULT_SETTINGS);
    }

    const s = store[SETTINGS_KEY];
    if (typeof s.activePackId !== 'string') s.activePackId = DEFAULT_SETTINGS.activePackId;
    if (typeof s.scale !== 'number' || Number.isNaN(s.scale)) s.scale = DEFAULT_SETTINGS.scale;
    if (typeof s.topbarActiveText !== 'boolean') s.topbarActiveText = false;
    if (!s.customTopbarLabels || typeof s.customTopbarLabels !== 'object') s.customTopbarLabels = {};
    if (typeof s.excludeSelectors !== 'string') s.excludeSelectors = '';
    if (!s.customPacks || typeof s.customPacks !== 'object') s.customPacks = {};

    // 每个图标项目记住自己上一次选的风格；缺失或失效时默认取最右侧那一档（实心）
    if (!s.packFamilyVariants || typeof s.packFamilyVariants !== 'object') s.packFamilyVariants = {};
    for (const family of PACK_FAMILIES) {
        const ids = family.variants.map((v) => v.id);
        if (!ids.includes(s.packFamilyVariants[family.id])) {
            s.packFamilyVariants[family.id] = ids[ids.length - 1];
        }
    }

    if (!s.regions || typeof s.regions !== 'object') {
        s.regions = structuredClone(DEFAULT_REGION_SETTINGS);
    }
    for (const r of PRESET_REGIONS) {
        if (!s.regions[r.id] || typeof s.regions[r.id] !== 'object') {
            s.regions[r.id] = { enabled: r.defaultEnabled, scale: r.defaultScale };
        } else {
            if (typeof s.regions[r.id].enabled !== 'boolean') {
                s.regions[r.id].enabled = r.defaultEnabled;
            }
            if (typeof s.regions[r.id].scale !== 'number' || Number.isNaN(s.regions[r.id].scale)) {
                s.regions[r.id].scale = r.defaultScale;
            }
        }
    }

    return s;
}

function saveSettings() {
    const context = SillyTavern.getContext();
    if (typeof context.saveSettingsDebounced === 'function') {
        context.saveSettingsDebounced();
    } else {
        saveSettingsDebounced();
    }
}

function notify(type, message) {
    if (typeof toastr !== 'undefined' && typeof toastr[type] === 'function') {
        toastr[type](message, '图标随心');
    } else {
        console.log(`[图标随心] (${type}) ${message}`);
    }
}

/**
 * Apply current settings to the dynamic <style id="st-icon-pack-override"> element
 * and update the header badge.
 */
function applyCurrentPack() {
    const settings = getSettings();
    let pack = getPackById(settings.activePackId, settings.customPacks);

    if (settings.activePackId !== BUILTIN_PACK_IDS.NATIVE && !pack) {
        settings.activePackId = BUILTIN_PACK_IDS.NATIVE;
        saveSettings();
    }

    applyIconPackStyle(pack, settings.scale, settings.regions, settings.excludeSelectors, {
        topbarActiveText: settings.topbarActiveText,
        customTopbarLabels: settings.customTopbarLabels,
    });

    const badge = document.getElementById('stip_active_badge');
    if (badge) {
        if (!pack) {
            badge.textContent = '原生图标';
        } else {
            // 卡片名已去掉风格后缀，这里补回「项目 · 风格」，让人知道当前到底用的是哪一档
            const family = PACK_FAMILIES.find((f) => f.variants.some((v) => v.id === pack.id));
            const variant = family?.variants.find((v) => v.id === pack.id);
            badge.textContent = family && variant ? `${family.label} · ${variant.label}` : pack.name;
        }
    }
}

/**
 * 拖动滑块时每帧最多应用一次。
 * 全局缩放的重复应用本身已被结构指纹短路成一次自定义属性写入，
 * 但区域倍率会真正重建样式表，所以这里仍然按帧合并。
 */
let applyRafHandle = 0;
function scheduleApplyCurrentPack() {
    if (applyRafHandle) return;
    const run = () => {
        applyRafHandle = 0;
        applyCurrentPack();
    };
    if (typeof requestAnimationFrame === 'function') {
        applyRafHandle = requestAnimationFrame(run);
    } else {
        applyRafHandle = setTimeout(run, 16);
    }
}

function buildPackPreviewHtml(pack, trusted = false, max = 4) {
    if (!pack) {
        return '<span class="stip-hint">原生</span>';
    }
    const icons = resolvePackIcons(pack);
    const svgs = [];
    // 内置包是仓库里的常量，可以直接信；自定义包是外来数据，落进 innerHTML 之前再洗一遍。
    // （导入时已经洗过一次，这里是纵深防御：settings 也可能被手工编辑或被别的插件写入。）
    const push = (svg) => {
        const safe = trusted ? svg : sanitizeSvgMarkup(svg);
        if (safe) svgs.push(safe);
    };
    for (const key of PREVIEW_ICON_KEYS) {
        if (icons.has(key)) push(icons.get(key));
        if (svgs.length >= max) break;
    }
    if (svgs.length === 0) {
        let count = 0;
        for (const svg of icons.values()) {
            push(svg);
            if (++count >= max) break;
        }
    }
    return `<div class="stip-pack-preview" aria-hidden="true">${svgs.join('')}</div>`;
}

function renderPackList() {
    const container = document.getElementById('stip_pack_list');
    if (!container) return;

    const settings = getSettings();
    const allPacks = getAllPacks(settings.customPacks);
    const byId = new Map(allPacks.map((p) => [p.id, p]));
    const familyVariantIds = new Set(PACK_FAMILIES.flatMap((f) => f.variants.map((v) => v.id)));

    // 卡片顺序：原生 → 同族合并卡（按 PACK_FAMILIES 顺序）→ 其余独立包
    const cards = [{ kind: 'native' }];

    for (const family of PACK_FAMILIES) {
        const variants = family.variants
            .map((v) => ({ ...v, pack: byId.get(v.id) }))
            .filter((v) => v.pack);
        if (variants.length === 0) continue;
        // 高亮的是「这个项目上次选的风格」，和它当前是否启用无关 ——
        // 这样切到别的库以后，回来还是原来那一档。缺失时取最右侧（实心）。
        const remembered = settings.packFamilyVariants?.[family.id];
        const activeVariant = variants.find((v) => v.id === remembered) || variants[variants.length - 1];
        cards.push({ kind: 'family', family, variants, activeVariant });
    }

    for (const p of allPacks) {
        if (familyVariantIds.has(p.id)) continue;
        cards.push({ kind: 'single', pack: p });
    }

    container.innerHTML = '';

    for (const item of cards) {
        const pack = item.kind === 'native' ? null
            : item.kind === 'family' ? item.activeVariant.pack
                : item.pack;

        const cardId = item.kind === 'native' ? BUILTIN_PACK_IDS.NATIVE
            : item.kind === 'family' ? item.activeVariant.id
                : pack.id;

        // 同族卡：只要当前启用的是这一族里的任一风格，就算选中
        const isActive = item.kind === 'family'
            ? item.variants.some((v) => v.id === settings.activePackId)
            : settings.activePackId === cardId;

        const title = item.kind === 'native' ? '原生默认（关闭覆写）'
            : item.kind === 'family' ? item.family.label
                : pack.name;

        const iconCount = pack ? Object.keys(pack.icons || {}).length : 0;
        const meta = item.kind === 'native' ? '还原酒馆默认图标'
            : item.kind === 'family'
                ? `${iconCount} 个核心图标 · 内置 · ${item.variants.length} 种风格`
                : `${iconCount} 个核心图标 · ${pack.isBuiltin ? '内置' : (pack.author || '自定义')}`;

        const card = document.createElement('div');
        card.className = `stip-pack-card${isActive ? ' is-active' : ''}${item.kind === 'family' ? ' has-variants' : ''}`;
        card.setAttribute('role', 'radio');
        card.setAttribute('aria-checked', String(isActive));
        card.setAttribute('tabindex', '0');
        card.dataset.packId = cardId;
        card.title = item.kind === 'family' ? `${item.family.label} · ${item.family.note}` : meta;

        const left = document.createElement('div');
        left.className = 'stip-pack-left';

        const radio = document.createElement('span');
        radio.className = 'stip-pack-radio';

        const nameEl = document.createElement('span');
        nameEl.className = 'stip-pack-name';
        nameEl.textContent = title;

        left.append(radio, nameEl);

        const right = document.createElement('div');
        right.className = 'stip-pack-right';
        right.innerHTML = buildPackPreviewHtml(pack, item.kind === 'native' || pack.isBuiltin,
            item.kind === 'family' ? 2 : 4);

        // 同族卡：风格分段开关（放在预览图标之后，即卡片最右侧）
        if (item.kind === 'family' && item.variants.length > 1) {
            const sw = document.createElement('div');
            sw.className = 'stip-variant-switch';
            sw.setAttribute('role', 'group');
            sw.setAttribute('aria-label', `${item.family.label} 风格`);
            for (const v of item.variants) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `stip-variant-btn${v.id === item.activeVariant.id ? ' is-on' : ''}`;
                btn.textContent = v.label;
                btn.title = v.pack.description || v.pack.name;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // 记下这个项目的选择，同时立刻启用
                    settings.packFamilyVariants[item.family.id] = v.id;
                    settings.activePackId = v.id;
                    saveSettings();
                    applyCurrentPack();
                    renderPackList();
                });
                sw.appendChild(btn);
            }
            right.appendChild(sw);
        } else if (item.kind === 'single' && pack.isBuiltin) {
            // 没有风格切换的内置包：右侧放一个静态风格位，保持每张卡片右侧结构一致
            const pill = document.createElement('span');
            pill.className = 'stip-variant-static';
            pill.textContent = PACK_STYLE_LABELS[pack.id] || '实心';
            pill.title = `${pack.name} 只有这一种风格`;
            right.appendChild(pill);
        }

        if (item.kind === 'single' && !pack.isBuiltin) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'stip-pack-delete';
            delBtn.title = '删除此自定义图标包';
            delBtn.textContent = '✕';
            delBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                delete settings.customPacks[pack.id];
                if (settings.activePackId === pack.id) {
                    settings.activePackId = BUILTIN_PACK_IDS.NATIVE;
                }
                saveSettings();
                applyCurrentPack();
                renderPackList();
                notify('info', `已删除图标包「${pack.name}」`);
            });
            right.appendChild(delBtn);
        }

        card.append(left, right);

        const selectPack = () => {
            settings.activePackId = cardId;
            saveSettings();
            applyCurrentPack();
            renderPackList();
        };

        card.addEventListener('click', selectPack);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectPack();
            }
        });

        container.appendChild(card);
    }
}

function updateRegionsCountBadge() {
    const countEl = document.getElementById('stip_regions_count');
    if (!countEl) return;
    const settings = getSettings();
    const enabledCount = PRESET_REGIONS.filter((r) => settings.regions[r.id]?.enabled !== false).length;
    countEl.textContent = `已启用 ${enabledCount}/${PRESET_REGIONS.length} 项`;
}

function renderRegionList() {
    const container = document.getElementById('stip_region_list');
    if (!container) return;

    const settings = getSettings();
    container.innerHTML = '';
    updateRegionsCountBadge();

    for (const region of PRESET_REGIONS) {
        const cfg = settings.regions[region.id];
        const row = document.createElement('div');
        row.className = `stip-region-row${cfg.enabled ? '' : ' is-disabled'}`;

        const label = document.createElement('label');
        label.className = 'stip-region-toggle';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = cfg.enabled;

        const title = document.createElement('span');
        title.className = 'stip-region-name';
        title.textContent = region.label;

        label.append(checkbox, title);

        const scaleRow = document.createElement('div');
        scaleRow.className = 'stip-region-scale-row';

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'stip-region-slider';
        slider.min = '0.70';
        slider.max = '1.40';
        slider.step = '0.05';
        slider.value = cfg.scale.toFixed(2);
        slider.disabled = !cfg.enabled;

        const valLabel = document.createElement('span');
        valLabel.className = 'stip-region-scale-val';
        valLabel.textContent = cfg.enabled ? `${cfg.scale.toFixed(2)}x` : '已排除';

        checkbox.addEventListener('change', () => {
            cfg.enabled = checkbox.checked;
            slider.disabled = !cfg.enabled;
            row.classList.toggle('is-disabled', !cfg.enabled);
            valLabel.textContent = cfg.enabled ? `${cfg.scale.toFixed(2)}x` : '已排除';
            updateRegionsCountBadge();
            applyCurrentPack();
            saveSettings();
        });

        slider.addEventListener('input', () => {
            const val = Number(slider.value);
            cfg.scale = val;
            valLabel.textContent = `${val.toFixed(2)}x`;
            scheduleApplyCurrentPack();
            saveSettings();
        });

        scaleRow.append(slider, valLabel);
        row.append(label, scaleRow);
        container.appendChild(row);
    }
}

function renderCustomTopbarList() {
    const container = document.getElementById('stip_topbar_custom_list');
    if (!container) return;

    const settings = getSettings();
    const icons = document.querySelectorAll('#top-settings-holder .drawer-icon, #top-bar .drawer-icon');
    const seen = new Set();
    container.innerHTML = '';

    for (const el of icons) {
        let key = '';
        if (el.id && /^[a-zA-Z0-9_-]+$/.test(el.id)) {
            key = `#${el.id}`;
        } else {
            for (const cls of el.classList) {
                if (cls.startsWith('fa-') && !FA_UTILITY_CLASSES.has(cls)) {
                    key = `.${cls}`;
                    break;
                }
            }
        }
        if (!key || seen.has(key)) continue;
        seen.add(key);

        let defaultLabel = '';
        for (const cls of el.classList) {
            if (TOPBAR_LABELS[cls]) {
                defaultLabel = TOPBAR_LABELS[cls];
                break;
            }
        }
        const rawTitle = (el.getAttribute('title') || '').trim();
        const displayHint = defaultLabel
            ? `${defaultLabel}${rawTitle ? ` (${rawTitle})` : ''}`
            : (rawTitle || key);

        const row = document.createElement('div');
        row.className = 'stip-topbar-custom-row';

        const nameEl = document.createElement('span');
        nameEl.className = 'stip-topbar-custom-name';
        nameEl.textContent = displayHint;
        nameEl.title = `${displayHint} [${key}]`;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'text_pole stip-topbar-custom-input';
        input.maxLength = 4;
        input.placeholder = defaultLabel || '默认';
        input.value = settings.customTopbarLabels[key] || '';

        input.addEventListener('input', () => {
            const val = input.value.trim();
            if (val) {
                settings.customTopbarLabels[key] = val;
            } else {
                delete settings.customTopbarLabels[key];
            }
            applyCurrentPack();
            saveSettings();
        });

        row.append(nameEl, input);
        container.appendChild(row);
    }

    if (seen.size === 0) {
        container.innerHTML = '<span class="stip-hint">未检测到顶栏图标</span>';
    }
}

function bindEvents() {
    const settings = getSettings();

    // 1. Click-to-toggle Help Popover + click outside to close
    const helpBtn = document.getElementById('stip_help_btn');
    const helpPopover = document.getElementById('stip_help_popover');
    if (helpBtn && helpPopover) {
        helpBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = helpPopover.hasAttribute('hidden');
            if (willOpen) {
                helpPopover.removeAttribute('hidden');
                helpBtn.setAttribute('aria-expanded', 'true');
            } else {
                helpPopover.setAttribute('hidden', '');
                helpBtn.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('click', (e) => {
            if (!helpPopover.hasAttribute('hidden') && !helpPopover.contains(e.target) && e.target !== helpBtn) {
                helpPopover.setAttribute('hidden', '');
                helpBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 2. Global Scale Slider
    const slider = document.getElementById('stip_scale_slider');
    const scaleVal = document.getElementById('stip_scale_value');
    const resetBtn = document.getElementById('stip_scale_reset');

    const updateScaleUI = (val) => {
        if (slider) slider.value = val.toFixed(2);
        if (scaleVal) scaleVal.textContent = `${val.toFixed(2)}x`;
    };
    updateScaleUI(settings.scale);

    slider?.addEventListener('input', () => {
        const val = Number(slider.value);
        settings.scale = val;
        updateScaleUI(val);
        scheduleApplyCurrentPack();
        saveSettings();
    });

    resetBtn?.addEventListener('click', () => {
        settings.scale = 1.0;
        updateScaleUI(1.0);
        applyCurrentPack();
        saveSettings();
    });

    // 3. Topbar Active Text Toggle & Reset Regions
    const topbarTextToggle = document.getElementById('stip_topbar_text_toggle');
    if (topbarTextToggle) {
        topbarTextToggle.checked = settings.topbarActiveText;
        topbarTextToggle.addEventListener('change', () => {
            settings.topbarActiveText = topbarTextToggle.checked;
            applyCurrentPack();
            saveSettings();
        });
    }

    const topbarCustomDrawer = document.getElementById('stip_topbar_custom_drawer');
    const topbarRefreshBtn = document.getElementById('stip_topbar_refresh_btn');
    topbarCustomDrawer?.addEventListener('toggle', () => {
        if (topbarCustomDrawer.open) renderCustomTopbarList();
    });
    topbarRefreshBtn?.addEventListener('click', () => renderCustomTopbarList());

    const resetRegionsBtn = document.getElementById('stip_regions_reset');
    resetRegionsBtn?.addEventListener('click', () => {
        settings.regions = structuredClone(DEFAULT_REGION_SETTINGS);
        applyCurrentPack();
        renderRegionList();
        saveSettings();
        notify('info', '已恢复全部区域默认设置');
    });

    // 4. Advanced Exclusion Selectors
    const excludeInput = document.getElementById('stip_exclude_input');
    if (excludeInput) {
        excludeInput.value = settings.excludeSelectors;
        excludeInput.addEventListener('input', () => {
            settings.excludeSelectors = excludeInput.value;
            clearTimeout(excludeDebounceTimer);
            excludeDebounceTimer = setTimeout(() => {
                applyCurrentPack();
                saveSettings();
            }, 250);
        });
    }

    // 5. Import / Export JSON
    const importBtn = document.getElementById('stip_import_btn');
    const importFile = document.getElementById('stip_import_file');
    const exportBtn = document.getElementById('stip_export_btn');

    importBtn?.addEventListener('click', () => importFile?.click());
    importFile?.addEventListener('change', async () => {
        const file = importFile.files?.[0];
        importFile.value = '';
        if (!file) return;

        try {
            const text = await file.text();
            const parsed = JSON.parse(text);
            const result = validateImportedPack(parsed, settings.customPacks);
            if (!result.ok) {
                notify('error', `导入失败：${result.error}`);
                return;
            }
            settings.customPacks[result.pack.id] = result.pack;
            settings.activePackId = result.pack.id;
            saveSettings();
            applyCurrentPack();
            renderPackList();
            notify('success', `已导入并启用「${result.pack.name}」`);
        } catch (err) {
            notify('error', `JSON 解析失败：${err.message}`);
        }
    });

    exportBtn?.addEventListener('click', () => {
        const currentPack = getPackById(settings.activePackId, settings.customPacks)
            || getPackById(BUILTIN_PACK_IDS.MINGCUTE_FILL, settings.customPacks);
        exportPackAsJson(currentPack);
        notify('success', `已导出「${currentPack.name}」配置模板`);
    });

    // 6. Page Icon Scanner
    const scanBtn = document.getElementById('stip_scan_btn');
    const scanResultBox = document.getElementById('stip_scan_result');
    const scanStats = document.getElementById('stip_scan_stats');
    const uncoveredList = document.getElementById('stip_uncovered_list');
    const copyBtn = document.getElementById('stip_copy_uncovered_btn');

    scanBtn?.addEventListener('click', () => {
        const currentPack = getPackById(settings.activePackId, settings.customPacks);
        const res = scanPageIcons(currentPack);
        lastScanResult = res;

        scanResultBox?.removeAttribute('hidden');
        if (scanStats) {
            scanStats.textContent = `共发现 ${res.totalFound} 种图标，已覆盖 ${res.covered.length} 种（${res.coveragePercent}%），未覆盖 ${res.uncovered.length} 种`;
        }

        if (uncoveredList) {
            uncoveredList.innerHTML = '';
            if (res.uncovered.length === 0) {
                uncoveredList.innerHTML = '<span class="stip-hint">当前页面所有检测到的图标均已覆盖！</span>';
            } else {
                for (const item of res.uncovered) {
                    const chip = document.createElement('span');
                    chip.className = 'stip-chip';
                    chip.innerHTML = `${item.name}<span class="stip-chip-count">×${item.count}</span>`;
                    uncoveredList.appendChild(chip);
                }
            }
        }
    });

    copyBtn?.addEventListener('click', async () => {
        if (!lastScanResult || lastScanResult.uncovered.length === 0) {
            notify('info', '没有未覆盖的图标需要复制。');
            return;
        }
        const text = lastScanResult.uncovered.map((i) => i.name).join('\n');
        try {
            await navigator.clipboard.writeText(text);
            const original = copyBtn.textContent;
            copyBtn.textContent = '已复制 ✓';
            setTimeout(() => {
                copyBtn.textContent = original;
            }, 1500);
        } catch {
            notify('error', '无法访问剪贴板，请检查浏览器权限。');
        }
    });
}

function compareSemver(a, b) {
    const pa = String(a || '0').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '0').split('.').map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
        const diff = (pa[i] || 0) - (pb[i] || 0);
        if (diff !== 0) return diff;
    }
    return 0;
}

async function checkForUpdates() {
    try {
        const ts = Date.now();
        const [localRes, remoteRes] = await Promise.all([
            fetch(`${LOCAL_MANIFEST_URL}?t=${ts}`, { cache: 'no-store' }),
            fetch(`${REMOTE_MANIFEST_URL}?t=${ts}`, { cache: 'no-store' }),
        ]);
        if (!localRes.ok || !remoteRes.ok) return;

        const [localManifest, remoteManifest] = await Promise.all([
            localRes.json(),
            remoteRes.json(),
        ]);

        if (compareSemver(remoteManifest?.version, localManifest?.version) > 0) {
            const badge = document.getElementById('stip_new_badge');
            if (badge) {
                badge.removeAttribute('hidden');
                badge.title = `发现新版本 v${remoteManifest.version}（当前 v${localManifest.version}），可在扩展管理中更新`;
            }
        }
    } catch {
        // Silent ignore on offline or rate-limit errors
    }
}

jQuery(async () => {
    try {
        applyCurrentPack();

        // 重复初始化保护：扩展热重载 / 脚本被二次执行时，不要再追加第二个设置面板
        if (document.getElementById('st_icon_pack_settings')) {
            checkForUpdates();
            return;
        }

        const html = await $.get(`${EXTENSION_BASE_URL}settings.html`);
        const container = document.getElementById('extensions_settings2')
            || document.getElementById('extensions_settings');

        if (container) {
            $(container).append(html);
            renderPackList();
            renderRegionList();
            bindEvents();
            applyCurrentPack();
            checkForUpdates();
        }
    } catch (err) {
        console.error('[图标随心] 初始化失败:', err);
    }
});
