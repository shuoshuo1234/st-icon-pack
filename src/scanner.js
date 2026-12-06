import { FA_UTILITY_CLASSES } from './constants.js';
import { resolvePackIcons } from './css-engine.js';

/**
 * Scan the live DOM for all FontAwesome `fa-*` icon classes (excluding utility modifiers),
 * and compare them against the currently active icon pack.
 *
 * @param {object|null} activePack
 * @returns {{
 *   totalFound: number,
 *   covered: Array<{ name: string, count: number }>,
 *   uncovered: Array<{ name: string, count: number }>,
 *   coveragePercent: number
 * }}
 */
export function scanPageIcons(activePack) {
    const counts = new Map();
    const elements = document.querySelectorAll('[class*="fa-"]');

    for (const el of elements) {
        // Ignore elements inside our own plugin preview/scanner UI
        if (el.closest('#st_icon_pack_settings')) continue;

        for (const cls of el.classList) {
            if (!cls.startsWith('fa-')) continue;
            if (FA_UTILITY_CLASSES.has(cls)) continue;
            counts.set(cls, (counts.get(cls) || 0) + 1);
        }
    }

    const coveredMap = resolvePackIcons(activePack);
    const covered = [];
    const uncovered = [];

    for (const [name, count] of counts.entries()) {
        if (coveredMap.has(name)) {
            covered.push({ name, count });
        } else {
            uncovered.push({ name, count });
        }
    }

    covered.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    uncovered.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    const totalFound = counts.size;
    const coveragePercent = totalFound > 0
        ? Math.round((covered.length / totalFound) * 100)
        : 100;

    return {
        totalFound,
        covered,
        uncovered,
        coveragePercent,
    };
}
