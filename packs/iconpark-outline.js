import { BUILTIN_PACK_IDS } from '../src/constants.js';
import { COMMON_ALIASES } from './mingcute-fill.js';
import { HUGEICONS_STROKE_PACK } from './hugeicons-stroke.js';

const p = (body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

/**
 * IconPark Outline — 100% pure 1.8px ByteDance-inspired crisp geometric outline icons.
 * Inherits only from HUGEICONS_STROKE_PACK (never solid packs) and overrides topbar/core icons
 * with crisp rectangular/octagonal geometry so both outline packs look distinctly different.
 */
export const ICONPARK_OUTLINE_PACK = {
    id: BUILTIN_PACK_IDS.ICONPARK_OUTLINE,
    name: 'IconPark · 规整线框',
    author: '内置',
    version: '1.1.0',
    description: '纯线框规整几何风格，温和克制、适合工具面板。',
    aliases: COMMON_ALIASES,
    icons: {
        ...HUGEICONS_STROKE_PACK.icons,
        'fa-gear': p('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>'),
        'fa-sliders': p('<path d="M3.5 6h17M3.5 12h17M3.5 18h17"/><rect x="6.5" y="4" width="4" height="4" rx="1"/><rect x="13.5" y="10" width="4" height="4" rx="1"/><rect x="8.5" y="16" width="4" height="4" rx="1"/>'),
        'fa-bars': p('<path d="M4.5 6.5h15M4.5 12h15M4.5 17.5h15"/>'),
        'fa-plug-circle-exclamation': p('<rect x="5" y="6" width="14" height="12" rx="2.5"/><path d="M9 3v3M15 3v3M12 9.5v3M12 15h.01"/>'),
        'fa-font': p('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8.5 17 12 7l3.5 10M9.8 14h4.4"/>'),
        'fa-book-atlas': p('<path d="M5 3h14v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 7h8M8 11h8M8 15h5"/>'),
        'fa-user-cog': p('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="9.5" r="2.8"/><path d="M7.5 17.5c1-2 2.5-3 4.5-3s3.5 1 4.5 3"/>'),
        'fa-panorama': p('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 16 5-5 4 4 3-3 4 4"/><circle cx="8" cy="8.5" r="1.3"/>'),
        'fa-cubes': p('<rect x="8.5" y="3" width="7" height="7" rx="1"/><rect x="3" y="13" width="7" height="7" rx="1"/><rect x="14" y="13" width="7" height="7" rx="1"/>'),
        'fa-clock': p('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7.5V12l3 2.5"/>'),
        'fa-face-smile': p('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M9 10v1M15 10v1M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/>'),
        'fa-address-card': p('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 10h3v3H7zM13 10h4M13 14h4"/>'),
        'fa-layer-group': p('<rect x="4" y="4" width="16" height="4" rx="1"/><rect x="4" y="10" width="16" height="4" rx="1"/><rect x="4" y="16" width="16" height="4" rx="1"/>'),
        'fa-paper-plane': p('<path d="M21 3 3.5 10.5l6.5 3.5 3.5 6.5L21 3ZM10 14l5-5"/>'),
        'fa-play': p('<polygon points="7,5 19,12 7,19"/>'),
        'fa-pause': p('<path d="M8 5v14M16 5v14"/>'),
        'fa-stop': p('<rect x="5.5" y="5.5" width="13" height="13" rx="2"/>'),
        'fa-star': p('<path d="m12 3.2 2.7 5.5 6 .9-4.35 4.25 1.03 6L12 17l-5.38 2.85 1.03-6L3.3 9.6l6-.9L12 3.2Z"/>'),
        'fa-circle-chevron-down': p('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8.5 10.5 3.5 3.5 3.5-3.5"/>'),
        'fa-circle-chevron-up': p('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8.5 13.5 3.5-3.5 3.5 3.5"/>'),
        'fa-bolt': p('<path d="M13 3 5 14h6.5L10.5 21 19 10h-6.5L13 3Z"/>'),
    },
};
