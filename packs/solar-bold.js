import { BUILTIN_PACK_IDS } from '../src/constants.js';
import { COMMON_ALIASES, MINGCUTE_FILL_PACK } from './mingcute-fill.js';

const s = (body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">${body}</svg>`;

/**
 * Solar Bold — Thick, high-contrast rounded geometric silhouettes tailored for dark toolbars.
 * All paths use 100% solid `currentColor` with crisp evenodd cutouts.
 */
export const SOLAR_BOLD_PACK = {
    id: BUILTIN_PACK_IDS.SOLAR_BOLD,
    name: 'Solar · 饱满几何',
    author: '内置',
    version: '1.0.0',
    description: '饱满厚实的现代几何风格，在深色面板中辨识度极高。',
    aliases: COMMON_ALIASES,
    icons: {
        ...MINGCUTE_FILL_PACK.icons,
        'fa-gear': s('<path fill-rule="evenodd" d="M12 2a3 3 0 0 1 2.9 2.25l.15.6a1.5 1.5 0 0 0 2.02.98l.55-.25a3 3 0 0 1 3.8 3.8l-.25.55a1.5 1.5 0 0 0 .98 2.02l.6.15a3 3 0 0 1 0 5.8l-.6.15a1.5 1.5 0 0 0-.98 2.02l.25.55a3 3 0 0 1-3.8 3.8l-.55-.25a1.5 1.5 0 0 0-2.02.98l-.15.6a3 3 0 0 1-5.8 0l-.15-.6a1.5 1.5 0 0 0-2.02-.98l-.55.25a3 3 0 0 1-3.8-3.8l.25-.55a1.5 1.5 0 0 0-.98-2.02l-.6-.15a3 3 0 0 1 0-5.8l.6-.15a1.5 1.5 0 0 0 .98-2.02l-.25-.55a3 3 0 0 1 3.8-3.8l.55.25a1.5 1.5 0 0 0 2.02-.98l.15-.6A3 3 0 0 1 12 2Zm0 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>'),
        'fa-bars': s('<rect x="2.5" y="4" width="19" height="3.6" rx="1.8"/><rect x="2.5" y="10.2" width="19" height="3.6" rx="1.8"/><rect x="2.5" y="16.4" width="19" height="3.6" rx="1.8"/>'),
        'fa-sliders': s('<path fill-rule="evenodd" d="M3 5.5A1.5 1.5 0 0 1 4.5 4h15a1.5 1.5 0 0 1 0 3h-15A1.5 1.5 0 0 1 3 5.5ZM3 12a1.5 1.5 0 0 1 1.5-1.5h15a1.5 1.5 0 0 1 0 3h-15A1.5 1.5 0 0 1 3 12Zm1.5 5a1.5 1.5 0 0 0 0 3h15a1.5 1.5 0 0 0 0-3h-15Z"/><circle cx="8" cy="5.5" r="3"/><circle cx="16" cy="12" r="3"/><circle cx="10" cy="18.5" r="3"/>'),
        'fa-paper-plane': s('<path fill-rule="evenodd" d="M20.8 2.8a2 2 0 0 1 1.05 2.48l-6.6 15.8a2 2 0 0 1-3.67.07l-2.4-5.4-5.4-2.4a2 2 0 0 1 .07-3.67l15.8-6.6a2 2 0 0 1 1.15-.28Zm-5.1 5.1-4.8 4.8a1 1 0 1 1-1.4-1.4l4.8-4.8a1 1 0 1 1 1.4 1.4Z"/>'),
        'fa-play': s('<path d="M6.5 4.6a2.2 2.2 0 0 1 3.35-1.88l10.2 6.2a2.2 2.2 0 0 1 0 3.76l-10.2 6.2A2.2 2.2 0 0 1 6.5 17V4.6Z"/>'),
        'fa-pause': s('<rect x="4.5" y="3.5" width="5.8" height="17" rx="2.4"/><rect x="13.7" y="3.5" width="5.8" height="17" rx="2.4"/>'),
        'fa-stop': s('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/>'),
        'fa-star': s('<path d="M12 2.4a1.6 1.6 0 0 1 1.44.9l2.2 4.46 4.92.72a1.6 1.6 0 0 1 .89 2.73l-3.56 3.47.84 4.9a1.6 1.6 0 0 1-2.32 1.69L12 18.96l-4.41 2.31a1.6 1.6 0 0 1-2.32-1.69l.84-4.9L2.55 11.2a1.6 1.6 0 0 1 .89-2.73l4.92-.72 2.2-4.46A1.6 1.6 0 0 1 12 2.4Z"/>'),
        'fa-circle-chevron-down': s('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-4.1 8.1a1.4 1.4 0 0 1 1.98 0L12 12.22l2.12-2.12a1.4 1.4 0 1 1 1.98 1.98l-3.1 3.1a1.4 1.4 0 0 1-2 0l-3.1-3.1a1.4 1.4 0 0 1 0-1.98Z"/>'),
        'fa-circle-chevron-up': s('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.1 13.9a1.4 1.4 0 0 1-1.98 0L12 13.78l-2.12 2.12a1.4 1.4 0 1 1-1.98-1.98l3.1-3.1a1.4 1.4 0 0 1 2 0l3.1 3.1a1.4 1.4 0 0 1 0 1.98Z"/>'),
        'fa-plug-circle-exclamation': s('<path fill-rule="evenodd" d="M8.5 2a1.5 1.5 0 0 1 1.5 1.5V6h4V3.5a1.5 1.5 0 0 1 3 0V6h1.5A1.5 1.5 0 0 1 20 7.5V11a8 8 0 0 1-6.5 7.86V21a1.5 1.5 0 0 1-3 0v-2.14A8 8 0 0 1 4 11V7.5A1.5 1.5 0 0 1 5.5 6H7V3.5A1.5 1.5 0 0 1 8.5 2Zm3.5 6.8a1.2 1.2 0 0 0-1.2 1.2v3a1.2 1.2 0 1 0 2.4 0v-3a1.2 1.2 0 0 0-1.2-1.2Zm0 6.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"/>'),
        'fa-font': s('<path d="M9.6 3.5a2 2 0 0 1 3.8 0l6 15.5a1.8 1.8 0 1 1-3.36 1.3L14.8 17H9.2l-1.24 3.3a1.8 1.8 0 1 1-3.36-1.3l6-15.5Zm.8 10h3.2L12 9.2 10.4 13.5Z"/>'),
        'fa-book-atlas': s('<path fill-rule="evenodd" d="M4.5 2.5h15A2.5 2.5 0 0 1 22 5v14a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19V5a2.5 2.5 0 0 1 2.5-2.5ZM12 6a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm-5.5 11.5h11v1.8h-11v-1.8Z"/>'),
        'fa-user-cog': s('<circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 19.5c0-3.5 3.8-5.8 8.5-5.8s8.5 2.3 8.5 5.8v1.2h-17v-1.2Z"/>'),
        'fa-panorama': s('<path fill-rule="evenodd" d="M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7Zm6.5 3.2a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Zm-3.2 6.8h13.4l-4-5.2a1.1 1.1 0 0 0-1.74 0l-2.3 3-1.35-1.6a1.1 1.1 0 0 0-1.7.04L5.3 17Z"/>'),
        'fa-cubes': s('<circle cx="12" cy="6.5" r="4"/><circle cx="6.5" cy="16.5" r="4"/><circle cx="17.5" cy="16.5" r="4"/>'),
        'fa-clock': s('<path fill-rule="evenodd" d="M12 1.8a10.2 10.2 0 1 0 0 20.4 10.2 10.2 0 0 0 0-20.4Zm0 4.5a1.5 1.5 0 0 1 1.5 1.5v3.5l2.8 1.6a1.5 1.5 0 1 1-1.5 2.6l-3.55-2.05A1.5 1.5 0 0 1 10.5 12V7.8a1.5 1.5 0 0 1 1.5-1.5Z"/>'),
        'fa-face-smile': s('<path fill-rule="evenodd" d="M12 1.8a10.2 10.2 0 1 0 0 20.4 10.2 10.2 0 0 0 0-20.4ZM8.5 8.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Zm7 0a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Zm-7.6 5.7a1.4 1.4 0 0 1 1.94-.36 4.4 4.4 0 0 0 4.32 0 1.4 1.4 0 1 1 1.58 2.3 7.2 7.2 0 0 1-7.48 0 1.4 1.4 0 0 1-.36-1.94Z"/>'),
        'fa-address-card': s('<path fill-rule="evenodd" d="M2 6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6Zm6.5 5.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Zm-3.5 5.3c0-1.7 1.5-3 3.5-3s3.5 1.3 3.5 3v.5H5v-.5ZM13.5 9h5v2h-5V9Zm0 4h5v2h-5v-2Z"/>'),
        'fa-layer-group': s('<rect x="3" y="3" width="18" height="4.8" rx="2.4"/><rect x="3" y="9.6" width="18" height="4.8" rx="2.4"/><rect x="3" y="16.2" width="18" height="4.8" rx="2.4"/>'),
        'fa-wand-magic-sparkles': s('<path d="M14.8 4.8a1.6 1.6 0 0 1 2.26 0l2.14 2.14a1.6 1.6 0 0 1 0 2.26l-8 8a1.6 1.6 0 0 1-2.26 0L6.8 15.06a1.6 1.6 0 0 1 0-2.26l8-8Z"/><circle cx="7" cy="6.5" r="1.6"/><circle cx="17.5" cy="16.5" r="1.6"/>'),
    },
};
