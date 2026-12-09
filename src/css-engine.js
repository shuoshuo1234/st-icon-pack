import { PRESET_REGIONS, STYLE_ELEMENT_ID, TOPBAR_LABELS } from './constants.js';

/**
 * Normalize an icon class name to always start with `fa-`.
 * @param {string} name
 * @returns {string}
 */
export function normalizeIconName(name) {
    const trimmed = String(name || '').trim();
    if (!trimmed) return '';
    return trimmed.startsWith('fa-') ? trimmed : `fa-${trimmed}`;
}

/**
 * Encode an inline SVG string into a safe CSS `url("data:image/svg+xml,...")` value.
 * @param {string} svgString
 * @returns {string}
 */
export function svgToDataUri(svgString) {
    const cleaned = String(svgString || '')
        .trim()
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\s+/g, ' ')
        .replace(/>\s+</g, '><');

    const encoded = encodeURIComponent(cleaned)
        .replace(/%20/g, ' ')
        .replace(/%3D/g, '=')
        .replace(/%3A/g, ':')
        .replace(/%2F/g, '/')
        .replace(/%22/g, "'");

    return `url("data:image/svg+xml,${encoded}")`;
}

/**
 * Parse user-provided exclusion selectors (newline or comma separated) and validate them.
 * @param {string} rawText
 * @returns {string[]}
 */
export function parseExcludeSelectors(rawText) {
    if (!rawText || typeof rawText !== 'string') return [];

    const candidates = rawText
        .split(/[\r\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);

    const valid = [];
    for (const sel of candidates) {
        try {
            document.createDocumentFragment().querySelector(sel);
            valid.push(sel);
        } catch {
            // Skip invalid selector safely
        }
    }
    return valid;
}

/**
 * Resolve all icon mappings of a pack, expanding `aliases` onto `icons`.
 * @param {object|null} pack
 * @returns {Map<string, string>} Map of `fa-xxx` -> SVG string
 */
export function resolvePackIcons(pack) {
    const map = new Map();
    if (!pack || !pack.icons || typeof pack.icons !== 'object') {
        return map;
    }

    for (const [rawKey, svg] of Object.entries(pack.icons)) {
        const key = normalizeIconName(rawKey);
        if (key && typeof svg === 'string' && svg.includes('<svg')) {
            map.set(key, svg);
        }
    }

    if (pack.aliases && typeof pack.aliases === 'object') {
        for (const [rawAlias, rawTarget] of Object.entries(pack.aliases)) {
            const alias = normalizeIconName(rawAlias);
            const target = normalizeIconName(rawTarget);
            if (alias && target && map.has(target) && !map.has(alias)) {
                map.set(alias, map.get(target));
            }
        }
    }

    return map;
}

/**
 * 收集「原生 FontAwesome 里有 content 规则」的图标类名。
 *
 * 为什么需要：基础规则现在刻意不清空 content（清空了就没法还原，见下方注释），
 * 于是伪元素只在原生 content 存在时才会生成。图标包里有一小撮类名（FA4/Pro 的旧名，
 * 例如 fa-floppy-o、fa-sparkles、fa-moon-stars）在 FontAwesome 里根本没有字形 ——
 * 这类类名必须由我们补一条 `content: ""` 才能把图标显示出来，否则会静默不显示。
 *
 * 结果按页面缓存一次；读不到样式表时返回 null（调用方据此退回旧行为，不影响主路径）。
 * @returns {Set<string>|null}
 */
let nativeContentClassCache;
function collectNativeContentClasses() {
    if (nativeContentClassCache !== undefined) return nativeContentClassCache;
    nativeContentClassCache = null;

    if (typeof document === 'undefined' || !document.styleSheets) return nativeContentClassCache;

    const found = new Set();
    try {
        for (const sheet of Array.from(document.styleSheets)) {
            let rules;
            try {
                rules = sheet.cssRules;
            } catch {
                continue; // 跨域样式表读不到，跳过
            }
            if (!rules) continue;
            for (const rule of Array.from(rules)) {
                const selector = rule?.selectorText;
                if (!selector || !selector.includes(':before')) continue;
                if (!rule.style || !rule.style.getPropertyValue('content')) continue;
                for (const token of selector.match(/\.fa-[a-z0-9-]+/gi) || []) {
                    found.add(token.slice(1).toLowerCase());
                }
            }
        }
    } catch {
        /* 整体失败就当作未知 */
    }

    nativeContentClassCache = found;
    return nativeContentClassCache;
}

/**
 * Build the dynamic CSS string for `#st-icon-pack-override`.
 * Supports global scale, per-region scale overrides, per-region disable/exclude,
 * and clean alignment for SillyTavern's top bar, bottom send form, and drawer arrows.
 *
 * @param {object|null} pack
 * @param {number} globalScale
 * @param {Record<string, { enabled: boolean, scale: number }>} regionSettings
 * @param {string} excludeSelectorsRaw
 * @param {{ topbarActiveText?: boolean }} options
 * @returns {string}
 */
export function buildOverrideCss(pack, globalScale = 1.0, regionSettings = {}, excludeSelectorsRaw = '', options = {}) {
    const iconMap = resolvePackIcons(pack);
    const topbarActiveText = Boolean(options?.topbarActiveText);
    if (iconMap.size === 0 && !topbarActiveText) return '';

    const safeGlobalScale = Number.isFinite(Number(globalScale))
        ? Math.min(1.5, Math.max(0.5, Number(globalScale)))
        : 1.0;

    const iconClasses = Array.from(iconMap.keys());
    const lines = [
        `:root { --st-icon-pack-scale: ${safeGlobalScale.toFixed(3)}; }`,
        '',
    ];

    if (iconClasses.length > 0) {
        const baseSelectors = iconClasses.map((cls) => `.${cls}::before`).join(',\n');
        lines.push(
            `${baseSelectors} {`,
            // 刻意「不清空 content」：content 一旦被 !important 清空，就没有任何 CSS 手段能把它
            // 还原回 FontAwesome 的字形 —— `revert` 只回退到上一个来源（user/UA），会跳过同样属于
            // author 来源的 FA 规则，结果是 `content: normal`，伪元素干脆不生成（图标直接消失，
            // 而不是恢复原生）。所以这里保留 FA 的 content，改用 text-fill 把字形涂成透明：
            // 字形不可见、布局与 currentColor 都不受影响，排除区域只要把 text-fill 还原即可。
            `  -webkit-text-fill-color: transparent !important;`,
            `  display: inline-block !important;`,
            // 全局缩放与区域缩放拆成两个变量相乘：这样拖动「全局大小」只改一个自定义属性，
            // 不必重建整张表（每套包 134~169 KB / 201 条规则）。
            `  width: calc(1.01em * var(--st-icon-pack-scale, 1) * var(--st-icon-pack-region-scale, 1)) !important;`,
            `  height: calc(1.01em * var(--st-icon-pack-scale, 1) * var(--st-icon-pack-region-scale, 1)) !important;`,
            `  line-height: 1 !important;`,
            `  vertical-align: middle !important;`,
            `  flex-shrink: 0;`,
            `  background-color: currentColor;`,
            `  -webkit-mask-repeat: no-repeat;`,
            `  mask-repeat: no-repeat;`,
            `  -webkit-mask-position: center;`,
            `  mask-position: center;`,
            `  -webkit-mask-size: contain;`,
            `  mask-size: contain;`,
            `  -webkit-mask-mode: alpha;`,
            `  mask-mode: alpha;`,
            `}`,
            '',
        );

        // 原生没有字形的类名（FA4/Pro 旧名，如 fa-floppy-o / fa-sparkles / fa-moon-stars）
        // 必须自己把伪元素撑出来，否则静默不显示 —— 这类类名在原生酒馆里本来就是空白，
        // 所以它们被排除区域还原成空白也不算回归。
        const nativeClasses = collectNativeContentClasses();
        if (nativeClasses && nativeClasses.size > 0) {
            const orphans = iconClasses.filter((cls) => !nativeClasses.has(cls.toLowerCase()));
            if (orphans.length > 0) {
                lines.push(
                    `/* 原生 FontAwesome 无字形，需自建伪元素: ${orphans.length} 个 */`,
                    `${orphans.map((cls) => `.${cls}::before`).join(',\n')} { content: "" !important; }`,
                    '',
                );
            }
        }
    }

    // Region-level non-destructive alignment (respects SillyTavern & theme font-size/layout)
    const isEnabled = (id, def = true) => (regionSettings?.[id] ? regionSettings[id].enabled !== false : def);

    if (isEnabled('popups')) {
        lines.push(
            `/* Popup menus (#options / #extensionsMenu) uniform icon & svg sizing across all plugins */`,
            `#options .options-content i,`,
            `#extensionsMenu i,`,
            `#extensionsMenu .extensionsMenuExtensionButton {`,
            `  width: 20px !important;`,
            `  height: 20px !important;`,
            `  font-size: calc(var(--mainFontSize, 14px) * 1.15) !important;`,
            `  display: inline-flex !important;`,
            `  align-items: center !important;`,
            `  justify-content: center !important;`,
            `  flex-shrink: 0 !important;`,
            `}`,
            `#options .options-content svg,`,
            `#extensionsMenu svg {`,
            `  width: 1.1em !important;`,
            `  height: 1.1em !important;`,
            `  flex-shrink: 0 !important;`,
            `}`,
            '',
        );
    }

    for (const [cls, svg] of iconMap.entries()) {
        const uri = svgToDataUri(svg);
        lines.push(`.${cls}::before { -webkit-mask-image: ${uri}; mask-image: ${uri}; }`);
    }

    // Per-region scale overrides & disabled region collection
    const disabledSelectors = [];
    for (const region of PRESET_REGIONS) {
        const cfg = regionSettings?.[region.id];
        const enabled = cfg ? cfg.enabled !== false : region.defaultEnabled;
        const regionScale = cfg && Number.isFinite(Number(cfg.scale))
            ? Math.min(1.6, Math.max(0.6, Number(cfg.scale)))
            : region.defaultScale;

        if (!enabled) {
            disabledSelectors.push(...region.selectors);
        } else if (Math.abs(regionScale - 1.0) > 0.001) {
            // 只写区域倍率，全局倍率由 --st-icon-pack-scale 在运行时相乘
            lines.push(`${region.selectors.join(', ')} { --st-icon-pack-region-scale: ${regionScale.toFixed(3)}; }`);
        }
    }

    // Combine disabled preset regions + custom advanced exclusion selectors
    const customExcludes = parseExcludeSelectors(excludeSelectorsRaw);
    const allExcludes = [...new Set([...disabledSelectors, ...customExcludes])];

    // Exclusion overrides only needed when icons are replaced
    if (allExcludes.length > 0 && iconClasses.length > 0) {
        lines.push('');
        const restoreSelectors = [];
        for (const ex of allExcludes) {
            for (const cls of iconClasses) {
                restoreSelectors.push(`${ex} .${cls}::before`);
                restoreSelectors.push(`${ex}.${cls}::before`);
            }
        }
        lines.push(`${restoreSelectors.join(',\n')} {`);
        // 还原字形显示：该属性的初始值就是 currentcolor，且 FontAwesome 从未声明过它，
        // 所以 `revert` 会稳稳回落到初始值 —— 与 content 的情况正好相反。
        lines.push(`  -webkit-text-fill-color: revert !important;`);
        lines.push(`  display: inline !important;`);
        lines.push(`  width: auto !important;`);
        lines.push(`  height: auto !important;`);
        lines.push(`  line-height: inherit !important;`);
        lines.push(`  vertical-align: middle !important;`);
        lines.push(`  background-color: transparent;`);
        lines.push(`  -webkit-mask-image: none;`);
        lines.push(`  mask-image: none;`);
        lines.push(`}`);
    }

    // Topbar active-state text (Plan A: borderless centered text, zero shift, native font)
    if (topbarActiveText) {
        lines.push(
            '',
            `/* Topbar active text mode (Plan A): borderless inline-flex center, zero flash, native font */`,
            `#top-settings-holder .drawer-icon, #top-bar .drawer-icon,`,
            `#top-settings-holder .drawer-icon::before, #top-bar .drawer-icon::before {`,
            `  transition: none !important;`,
            `}`,
            `#top-settings-holder .drawer-icon.closedIcon:hover, #top-bar .drawer-icon.closedIcon:hover {`,
            `  opacity: 0.35 !important;`,
            `}`,
            `#top-settings-holder .drawer-icon.openIcon, #top-bar .drawer-icon.openIcon {`,
            `  display: inline-flex !important;`,
            `  align-items: center !important;`,
            `  justify-content: center !important;`,
            `  min-width: 1.4em !important;`,
            `  overflow: visible !important;`,
            `  font-family: inherit !important;`,
            `  opacity: 1 !important;`,
            `}`,
            `#top-settings-holder .drawer-icon.openIcon::before, #top-bar .drawer-icon.openIcon::before {`,
            `  content: attr(title) !important;`,
            // 基础规则为了换图标把字形涂成了透明；这条规则要显示的恰恰是「文字」，
            // 必须把 text-fill 显式还原成 currentcolor（取下面 color 已设好的主题色），
            // 否则顶栏选中后是一个肉眼不可见的空白按钮。下面每条专属标签规则都不声明
            // text-fill，会继承本条，所以只在这一处还原即可覆盖全部 16 条文字规则。
            `  -webkit-text-fill-color: currentcolor !important;`,
            `  position: static !important;`,
            `  transform: translateY(-1px) !important;`,
            `  display: inline-flex !important;`,
            `  align-items: center !important;`,
            `  justify-content: center !important;`,
            `  font-family: inherit !important;`,
            `  font-size: 13px !important;`,
            `  font-weight: 600 !important;`,
            `  line-height: 1 !important;`,
            `  width: auto !important;`,
            `  height: auto !important;`,
            `  padding: 0 !important;`,
            `  white-space: nowrap !important;`,
            `  max-width: 4.4em !important;`,
            `  overflow: hidden !important;`,
            `  text-overflow: ellipsis !important;`,
            `  color: var(--SmartThemeQuoteColor, var(--SmartThemeBodyColor, inherit)) !important;`,
            `  background-color: transparent !important;`,
            `  -webkit-mask: none !important;`,
            `  mask: none !important;`,
            `}`,
            // API 状态图标是特例（title 是 "API Connections"，需要显式压成 "API"），
            // 它可能不在 #top-settings-holder 的匹配范围内，所以自己也声明一遍 text-fill。
            `#API-status-top.drawer-icon.openIcon::before { content: "API" !important; -webkit-text-fill-color: currentcolor !important; max-width: none !important; text-overflow: clip !important; }`,
        );
        for (const [cls, label] of Object.entries(TOPBAR_LABELS)) {
            lines.push(`#top-settings-holder .drawer-icon.openIcon.${cls}::before, #top-bar .drawer-icon.openIcon.${cls}::before { content: "${label}" !important; max-width: none !important; text-overflow: clip !important; }`);
        }

        // User-customized topbar labels (by #id or .fa-xxx class)
        const customLabels = options?.customTopbarLabels;
        if (customLabels && typeof customLabels === 'object') {
            for (const [key, rawLabel] of Object.entries(customLabels)) {
                const label = String(rawLabel || '').trim();
                const sel = String(key || '').trim();
                if (!label || !sel) continue;
                // Only allow safe single-token #id or .class selectors
                if (!/^[#.][a-zA-Z0-9_-]+$/.test(sel)) continue;
                const safeLabel = label.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                lines.push(
                    `#top-settings-holder .drawer-icon.openIcon${sel}::before, #top-bar .drawer-icon.openIcon${sel}::before { content: "${safeLabel}" !important; max-width: none !important; text-overflow: clip !important; }`,
                );
            }
        }
    }

    return lines.join('\n');
}

/** 上一次生成样式表时的「结构指纹」。结构没变就跳过重建。 */
let lastStructureKey = '';

function clampGlobalScale(value) {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(1.5, Math.max(0.5, n)) : 1.0;
}

function writeScaleVariable(value) {
    try {
        document.documentElement.style.setProperty('--st-icon-pack-scale', value.toFixed(3));
    } catch {
        /* 忽略：极端环境下 documentElement 不可写 */
    }
}

function clearScaleVariable() {
    try {
        document.documentElement.style.removeProperty('--st-icon-pack-scale');
    } catch {
        /* 忽略 */
    }
}

/**
 * 结构指纹：包内容 + 各区域开关/倍率 + 排除选择器 + 顶栏文字设置。
 * 刻意不含「全局缩放」——它由 CSS 变量在运行时相乘，改它不需要重建样式表。
 */
function buildStructureKey(pack, regionSettings, excludeSelectorsRaw, options) {
    const regions = PRESET_REGIONS.map((r) => {
        const cfg = regionSettings?.[r.id] || {};
        const enabled = cfg.enabled !== false ? 1 : 0;
        const scale = Number(cfg.scale ?? r.defaultScale);
        return `${r.id}:${enabled}:${Number.isFinite(scale) ? scale.toFixed(3) : '1.000'}`;
    }).join('|');

    const labels = Object.entries(options?.customTopbarLabels || {})
        .sort(([a], [b]) => String(a).localeCompare(String(b)))
        .map(([k, v]) => `${k}=${v}`)
        .join(',');

    const packKey = pack
        ? `${pack.id || '?'}#${Object.keys(pack.icons || {}).length}#${Object.keys(pack.aliases || {}).length}`
        : 'native';

    return [
        packKey,
        regions,
        parseExcludeSelectors(excludeSelectorsRaw).join(','),
        options?.topbarActiveText ? 1 : 0,
        labels,
    ].join('||');
}

/**
 * Apply or remove the `#st-icon-pack-override` <style> tag in <head>.
 *
 * 性能约定：每套包生成的 CSS 有 134~169 KB / 201 条 data-URI 规则，重建一次要重新解析
 * 整张表。而拖动「全局大小」滑块每秒会触发几十次 —— 那种情况下结构其实一点没变，
 * 所以这里用结构指纹短路，只写一个自定义属性。
 *
 * @param {object|null} pack
 * @param {number} globalScale
 * @param {Record<string, { enabled: boolean, scale: number }>} regionSettings
 * @param {string} excludeSelectorsRaw
 * @param {{ topbarActiveText?: boolean }} options
 */
export function applyIconPackStyle(pack, globalScale = 1.0, regionSettings = {}, excludeSelectorsRaw = '', options = {}) {
    let styleEl = document.getElementById(STYLE_ELEMENT_ID);
    const topbarActiveText = Boolean(options?.topbarActiveText);

    if (!pack && !topbarActiveText) {
        if (styleEl) styleEl.remove();
        lastStructureKey = '';
        clearScaleVariable();
        return;
    }

    const scale = clampGlobalScale(globalScale);
    const structureKey = buildStructureKey(pack, regionSettings, excludeSelectorsRaw, options);

    // 结构没变（典型场景：拖全局大小滑块）→ 只改缩放变量，跳过整张表重建
    if (styleEl && structureKey === lastStructureKey) {
        writeScaleVariable(scale);
        return;
    }

    const cssText = buildOverrideCss(pack, scale, regionSettings, excludeSelectorsRaw, options);
    if (!cssText) {
        if (styleEl) styleEl.remove();
        lastStructureKey = '';
        clearScaleVariable();
        return;
    }

    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = STYLE_ELEMENT_ID;
        document.head.appendChild(styleEl);
    }

    styleEl.textContent = cssText;
    lastStructureKey = structureKey;
    writeScaleVariable(scale);
}
