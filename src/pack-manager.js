import { BUILTIN_PACK_IDS } from './constants.js';
import { normalizeIconName } from './css-engine.js';
import { MINGCUTE_FILL_PACK } from '../packs/mingcute-fill.js';
import { ICONSAX_BULK_PACK } from '../packs/iconsax-bulk.js';
import { SOLAR_BOLD_PACK } from '../packs/solar-bold.js';
import { HUGEICONS_STROKE_PACK } from '../packs/hugeicons-stroke.js';
import { ICONPARK_OUTLINE_PACK } from '../packs/iconpark-outline.js';
import { TABLER_OUTLINE_PACK } from '../packs/tabler-outline.js';
import { TABLER_SOLID_PACK } from '../packs/tabler-solid.js';
import { BOOTSTRAP_SOLID_PACK } from '../packs/bootstrap-solid.js';
import { PHOSPHOR_THIN_PACK } from '../packs/phosphor-thin.js';
import { PHOSPHOR_BOLD_PACK } from '../packs/phosphor-bold.js';
import { PHOSPHOR_FILL_PACK } from '../packs/phosphor-fill.js';
import { PIXELART_PACK } from '../packs/pixelart.js';
import { MINGCUTE_LINE_PACK } from '../packs/mingcute-line.js';
import { SOLAR_LINEAR_PACK } from '../packs/solar-linear.js';

export const BUILTIN_PACKS = {
    [BUILTIN_PACK_IDS.MINGCUTE_FILL]: MINGCUTE_FILL_PACK,
    [BUILTIN_PACK_IDS.ICONSAX_BULK]: ICONSAX_BULK_PACK,
    [BUILTIN_PACK_IDS.SOLAR_BOLD]: SOLAR_BOLD_PACK,
    [BUILTIN_PACK_IDS.HUGEICONS_STROKE]: HUGEICONS_STROKE_PACK,
    [BUILTIN_PACK_IDS.ICONPARK_OUTLINE]: ICONPARK_OUTLINE_PACK,
    [BUILTIN_PACK_IDS.TABLER_OUTLINE]: TABLER_OUTLINE_PACK,
    [BUILTIN_PACK_IDS.TABLER_SOLID]: TABLER_SOLID_PACK,
    [BUILTIN_PACK_IDS.BOOTSTRAP_SOLID]: BOOTSTRAP_SOLID_PACK,
    [BUILTIN_PACK_IDS.PHOSPHOR_THIN]: PHOSPHOR_THIN_PACK,
    [BUILTIN_PACK_IDS.PHOSPHOR_BOLD]: PHOSPHOR_BOLD_PACK,
    [BUILTIN_PACK_IDS.PHOSPHOR_FILL]: PHOSPHOR_FILL_PACK,
    [BUILTIN_PACK_IDS.MINGCUTE_LINE]: MINGCUTE_LINE_PACK,
    [BUILTIN_PACK_IDS.SOLAR_LINEAR]: SOLAR_LINEAR_PACK,
    [BUILTIN_PACK_IDS.PIXELART]: PIXELART_PACK,
};

/** 允许出现在图标 SVG 里的标签（纯几何图形，不含 script/style/use/foreignObject/image）。 */
const SAFE_SVG_TAGS = new Set([
    'svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon',
]);

/** 允许出现的属性。任何 on* 事件、href/xlink:href、style、class、id 一律不在白名单内。 */
const SAFE_SVG_ATTRS = new Set([
    'xmlns', 'viewbox', 'fill', 'fill-rule', 'clip-rule', 'stroke', 'stroke-width',
    'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'stroke-dasharray',
    'stroke-opacity', 'fill-opacity', 'opacity', 'd', 'cx', 'cy', 'r', 'rx', 'ry',
    'x', 'y', 'x1', 'y1', 'x2', 'y2', 'width', 'height', 'points', 'transform',
]);

/** SVG 里少数需要保留大小写的属性名。 */
const CANONICAL_SVG_ATTR = { viewbox: 'viewBox' };

function rebuildSafeSvgNode(el) {
    const tag = String(el.tagName || '').toLowerCase();
    if (!SAFE_SVG_TAGS.has(tag)) return '';

    const attrs = [];
    for (const attr of Array.from(el.attributes)) {
        const name = String(attr.name || '').toLowerCase();
        if (!SAFE_SVG_ATTRS.has(name)) continue;
        const value = String(attr.value ?? '');
        // 属性值里不允许出现引号/尖括号，也不允许 javascript: 与 url(...)，杜绝二次逃逸
        if (/["'<>`]/.test(value)) continue;
        if (/javascript\s*:/i.test(value)) continue;
        if (/url\s*\(/i.test(value)) continue;
        attrs.push(`${CANONICAL_SVG_ATTR[name] || name}="${value}"`);
    }

    let inner = '';
    for (const child of Array.from(el.childNodes)) {
        if (child.nodeType === 1) inner += rebuildSafeSvgNode(child);
    }

    const attrText = attrs.length ? ` ${attrs.join(' ')}` : '';
    return inner ? `<${tag}${attrText}>${inner}</${tag}>` : `<${tag}${attrText}/>`;
}

/**
 * 把任意来源的 SVG 字符串洗成「只有白名单几何标签 + 白名单属性」的安全标记。
 *
 * 为什么必须有这一步：图标包的 SVG 会被拼进 `innerHTML` 做预览，而 `<svg onload>` 这类
 * 事件属性在 innerHTML 插入时**会真实执行**（已实测）。也就是说，导入一份别人分享的
 * JSON 图标包 = 在酒馆页面上下文执行任意 JS。DOMParser 生成的文档是惰性的（不执行脚本、
 * 不加载资源），所以先用它解析、再按白名单重建，是这里最可靠的做法。
 *
 * @param {string} raw
 * @returns {string} 安全的 SVG 标记；无法解析或无可保留内容时返回空串
 */
export function sanitizeSvgMarkup(raw) {
    const text = String(raw ?? '').trim();
    if (!text || !text.includes('<svg')) return '';
    if (typeof DOMParser === 'undefined') return '';

    let doc;
    try {
        doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    } catch {
        return '';
    }
    if (!doc || doc.getElementsByTagName('parsererror').length > 0) return '';

    const root = doc.documentElement;
    if (!root || String(root.tagName || '').toLowerCase() !== 'svg') return '';

    return rebuildSafeSvgNode(root);
}

/**
 * Return all available packs (built-in + user custom packs).
 * @param {Record<string, object>} customPacks
 * @returns {Array<object & { isBuiltin: boolean }>}
 */
export function getAllPacks(customPacks = {}) {
    const list = [
        { ...MINGCUTE_FILL_PACK, isBuiltin: true },
        { ...ICONSAX_BULK_PACK, isBuiltin: true },
        { ...SOLAR_BOLD_PACK, isBuiltin: true },
        { ...HUGEICONS_STROKE_PACK, isBuiltin: true },
        { ...ICONPARK_OUTLINE_PACK, isBuiltin: true },
        { ...TABLER_OUTLINE_PACK, isBuiltin: true },
        { ...TABLER_SOLID_PACK, isBuiltin: true },
        { ...BOOTSTRAP_SOLID_PACK, isBuiltin: true },
        { ...PHOSPHOR_THIN_PACK, isBuiltin: true },
        { ...PHOSPHOR_BOLD_PACK, isBuiltin: true },
        { ...PHOSPHOR_FILL_PACK, isBuiltin: true },
        { ...PIXELART_PACK, isBuiltin: true },
        { ...MINGCUTE_LINE_PACK, isBuiltin: true },
        { ...SOLAR_LINEAR_PACK, isBuiltin: true },
    ];

    if (customPacks && typeof customPacks === 'object') {
        for (const pack of Object.values(customPacks)) {
            if (pack && pack.id && pack.icons) {
                list.push({ ...pack, isBuiltin: false });
            }
        }
    }

    return list;
}

/**
 * Find a pack by ID across built-in and custom packs.
 * Returns null for `native`.
 * @param {string} packId
 * @param {Record<string, object>} customPacks
 * @returns {object|null}
 */
export function getPackById(packId, customPacks = {}) {
    if (!packId || packId === BUILTIN_PACK_IDS.NATIVE) {
        return null;
    }
    if (BUILTIN_PACKS[packId]) {
        return { ...BUILTIN_PACKS[packId], isBuiltin: true };
    }
    if (customPacks && customPacks[packId]) {
        return { ...customPacks[packId], isBuiltin: false };
    }
    return null;
}

/**
 * Validate and normalize an imported JSON icon pack object.
 * @param {any} raw
 * @param {Record<string, object>} existingCustomPacks
 * @returns {{ ok: true, pack: object } | { ok: false, error: string }}
 */
export function validateImportedPack(raw, existingCustomPacks = {}) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return { ok: false, error: 'JSON 根节点必须是对象格式。' };
    }

    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!name) {
        return { ok: false, error: '缺少必填字段 "name"（图标包名称）。' };
    }

    if (!raw.icons || typeof raw.icons !== 'object' || Array.isArray(raw.icons)) {
        return { ok: false, error: '缺少必填字段 "icons"（图标映射对象）。' };
    }

    const normalizedIcons = {};
    let validCount = 0;
    let rejectedCount = 0;
    for (const [k, v] of Object.entries(raw.icons)) {
        const key = normalizeIconName(k);
        if (!key) continue;
        // 每个图标都过一遍白名单净化：导入即落库，之后每次渲染都直接用它
        const safe = typeof v === 'string' ? sanitizeSvgMarkup(v) : '';
        if (safe) {
            normalizedIcons[key] = safe;
            validCount++;
        } else {
            rejectedCount++;
        }
    }

    if (validCount === 0) {
        return {
            ok: false,
            error: rejectedCount > 0
                ? '"icons" 里没有可用的图标：全部内容被安全检查拒绝（只允许 path/circle/rect 等几何标签与纯绘图属性）。'
                : '"icons" 中没有检测到有效的 <svg> 字符串。',
        };
    }

    let id = typeof raw.id === 'string' ? raw.id.trim().replace(/[^a-zA-Z0-9_-]/g, '-') : '';
    if (!id) {
        id = `custom-${Date.now()}`;
    }

    if (id === BUILTIN_PACK_IDS.NATIVE || BUILTIN_PACKS[id]) {
        id = `${id}-custom`;
    }

    if (existingCustomPacks[id]) {
        let suffix = 2;
        while (existingCustomPacks[`${id}-${suffix}`]) suffix++;
        id = `${id}-${suffix}`;
    }

    const normalizedAliases = {};
    if (raw.aliases && typeof raw.aliases === 'object' && !Array.isArray(raw.aliases)) {
        for (const [ak, av] of Object.entries(raw.aliases)) {
            const aliasKey = normalizeIconName(ak);
            const targetKey = normalizeIconName(av);
            if (aliasKey && targetKey) {
                normalizedAliases[aliasKey] = targetKey;
            }
        }
    }

    return {
        ok: true,
        pack: {
            id,
            name,
            author: typeof raw.author === 'string' ? raw.author.trim() : '自定义',
            version: typeof raw.version === 'string' ? raw.version.trim() : '1.0.0',
            description: typeof raw.description === 'string' ? raw.description.trim() : '',
            aliases: normalizedAliases,
            icons: normalizedIcons,
        },
    };
}

/**
 * Trigger a browser download of a pack as a formatted `.json` file.
 * @param {object} pack
 */
export function exportPackAsJson(pack) {
    const exportData = {
        id: pack.id,
        name: pack.name,
        author: pack.author || '图标随心',
        version: pack.version || '1.0.0',
        description: pack.description || '',
        aliases: pack.aliases || {},
        icons: pack.icons || {},
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pack.id || 'icon-pack'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
