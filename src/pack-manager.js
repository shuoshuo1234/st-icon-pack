import { BUILTIN_PACK_IDS } from './constants.js';
import { normalizeIconName } from './css-engine.js';
import { MINGCUTE_FILL_PACK } from '../packs/mingcute-fill.js';
import { ICONSAX_BULK_PACK } from '../packs/iconsax-bulk.js';
import { SOLAR_BOLD_PACK } from '../packs/solar-bold.js';
import { HUGEICONS_STROKE_PACK } from '../packs/hugeicons-stroke.js';
import { ICONPARK_OUTLINE_PACK } from '../packs/iconpark-outline.js';

export const BUILTIN_PACKS = {
    [BUILTIN_PACK_IDS.MINGCUTE_FILL]: MINGCUTE_FILL_PACK,
    [BUILTIN_PACK_IDS.ICONSAX_BULK]: ICONSAX_BULK_PACK,
    [BUILTIN_PACK_IDS.SOLAR_BOLD]: SOLAR_BOLD_PACK,
    [BUILTIN_PACK_IDS.HUGEICONS_STROKE]: HUGEICONS_STROKE_PACK,
    [BUILTIN_PACK_IDS.ICONPARK_OUTLINE]: ICONPARK_OUTLINE_PACK,
};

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
    for (const [k, v] of Object.entries(raw.icons)) {
        const key = normalizeIconName(k);
        if (key && typeof v === 'string' && v.includes('<svg')) {
            normalizedIcons[key] = v.trim();
            validCount++;
        }
    }

    if (validCount === 0) {
        return { ok: false, error: '"icons" 中没有检测到有效的 <svg> 字符串。' };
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
