import { BUILTIN_PACK_IDS } from '../src/constants.js';
import { COMMON_ALIASES } from './mingcute-fill.js';

const l = (body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

/**
 * Hugeicons Stroke Rounded — 100% pure 2px rounded-cap outline icons (zero solid fallback).
 */
export const HUGEICONS_STROKE_PACK = {
    id: BUILTIN_PACK_IDS.HUGEICONS_STROKE,
    name: 'Hugeicons · 圆角描边',
    author: '内置',
    version: '1.1.0',
    description: '纯线框圆角 2px 描边风格，轻量通透、全站风格统一。',
    aliases: COMMON_ALIASES,
    icons: {
        // 1. 顶部导航与系统设置 (12)
        'fa-gear': l('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>'),
        'fa-sliders': l('<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>'),
        'fa-bars': l('<path d="M4 6h16M4 12h16M4 18h16"/>'),
        'fa-plug': l('<path d="M12 22v-5M9 7V2M15 7V2M6 7h12v4a6 6 0 0 1-12 0V7Z"/>'),
        'fa-palette': l('<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/><circle cx="15.5" cy="10" r="1" fill="currentColor"/><circle cx="14.5" cy="14.5" r="1.5"/>'),
        'fa-robot': l('<rect x="4" y="6" width="16" height="14" rx="4"/><path d="M12 3v3M9 12h.01M15 12h.01M9 16h6"/>'),
        'fa-user': l('<circle cx="12" cy="7.5" r="4"/><path d="M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"/>'),
        'fa-users': l('<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-2.8 2.7-4.5 6-4.5s6 1.7 6 4.5"/><circle cx="16.5" cy="9" r="2.5"/><path d="M17 14.5c2.2.4 4 1.8 4 4.2"/>'),
        'fa-book': l('<path d="M5 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z"/><path d="M4 17h15M8 8h7"/>'),
        'fa-globe': l('<circle cx="12" cy="12" r="9"/><path d="M12 3c2.5 2.5 4 5.6 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.6-4-9s1.5-6.5 4-9ZM3.5 12h17"/>'),
        'fa-key': l('<circle cx="8" cy="14" r="4"/><path d="M11 11.5 20 3M17 6l2.5 2.5M14.5 8.5l2 2"/>'),
        'fa-power-off': l('<path d="M12 3v9M18.36 6.64a9 9 0 1 1-12.73 0"/>'),

        // 2. 聊天发送与消息操作 (14)
        'fa-paper-plane': l('<path d="M21 3 10 14M21 3l-6.5 18-4.5-7-7-4.5L21 3Z"/>'),
        'fa-stop': l('<rect x="5" y="5" width="14" height="14" rx="3"/>'),
        'fa-rotate-right': l('<path d="M19.5 5v4.5H15"/><path d="M18.8 11.2a7 7 0 1 0-2 5.3"/>'),
        'fa-pencil': l('<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 3 21l.5-4.5L17 3Z"/>'),
        'fa-pen-to-square': l('<path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/>'),
        'fa-trash-can': l('<path d="M4 6h16M9 6V4h6v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14M10 11v6M14 11v6"/>'),
        'fa-copy': l('<rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.5v9A2.5 2.5 0 0 0 6.5 17H8"/>'),
        'fa-clone': l('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>'),
        'fa-comments': l('<path d="M4 5h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8l-4 3V7a2 2 0 0 1 2-2Z"/><path d="M18 9h1a2 2 0 0 1 2 2v8l-3-2.2H9"/>'),
        'fa-comment-slash': l('<path d="M4 4l16 16M7.5 4H18a2 2 0 0 1 2 2v8.5M16 16H8l-4 3V6.5"/>'),
        'fa-ellipsis-vertical': l('<circle cx="12" cy="6" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="18" r="1.2" fill="currentColor"/>'),
        'fa-wand-magic-sparkles': l('<path d="m14.8 5.2 4 4L9.2 18.8l-4-4L14.8 5.2ZM12.3 7.7l4 4M6 4v3M4.5 5.5h3M18 14v3M16.5 15.5h3"/>'),
        'fa-face-smile': l('<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 14.5a4.5 4.5 0 0 0 7 0"/>'),
        'fa-star': l('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z"/>'),

        // 3. 媒体、语音与状态 (10)
        'fa-play': l('<path d="M7 5.2a1 1 0 0 1 1.52-.85l10.2 6.8a1 1 0 0 1 0 1.7l-10.2 6.8A1 1 0 0 1 7 18.8V5.2Z"/>'),
        'fa-pause': l('<rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/>'),
        'fa-volume-high': l('<path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>'),
        'fa-volume-xmark': l('<path d="M11 5 6 9H3v6h3l5 4V5ZM22 9l-6 6M16 9l6 6"/>'),
        'fa-image': l('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m6 17 4-4.5 3 3 2.5-2.5L18 17"/>'),
        'fa-image-portrait': l('<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="9.5" r="2.8"/><path d="M7.5 18.5c.8-2.3 2.4-3.5 4.5-3.5s3.7 1.2 4.5 3.5"/>'),
        'fa-music': l('<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
        'fa-film': l('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'),
        'fa-spinner': l('<path d="M12 3v3M12 18v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M3 12h3M18 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
        'fa-clock-rotate-left': l('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>'),

        // 4. 文件、导入导出与操作 (10)
        'fa-save': l('<path d="M5 3h11l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M7 3v5h8V3M8 21v-6h8v6"/>'),
        'fa-plus': l('<path d="M12 5v14M5 12h14"/>'),
        'fa-xmark': l('<path d="M6 6l12 12M18 6L6 18"/>'),
        'fa-check': l('<path d="m5 12 5 5L20 7"/>'),
        'fa-file-import': l('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M12 11v6M9 14l3 3 3-3"/>'),
        'fa-file-export': l('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M12 17v-6M9 14l3-3 3 3"/>'),
        'fa-download': l('<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>'),
        'fa-folder': l('<path d="M3 6a2 2 0 0 1 2-2h4.5l2 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"/>'),
        'fa-magnifying-glass': l('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
        'fa-link': l('<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.5-1.5"/>'),

        // 5. 折叠箭头、提示与辅助 (10)
        'fa-chevron-down': l('<path d="m6 9 6 6 6-6"/>'),
        'fa-chevron-up': l('<path d="m18 15-6-6-6 6"/>'),
        'fa-chevron-left': l('<path d="m15 6-6 6 6 6"/>'),
        'fa-chevron-right': l('<path d="m9 18 6-6-6-6"/>'),
        'fa-circle-chevron-down': l('<circle cx="12" cy="12" r="9"/><path d="m8.5 10.5 3.5 3.5 3.5-3.5"/>'),
        'fa-circle-info': l('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
        'fa-circle-question': l('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5M12 16.5h.01"/>'),
        'fa-triangle-exclamation': l('<path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.3 12.6a2 2 0 0 1-1.7 3H4.7a2 2 0 0 1-1.7-3L10.3 4.2ZM12 9v4M12 16.5h.01"/>'),
        'fa-eye': l('<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/>'),
        'fa-lock': l('<rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),

        // 6. 酒馆顶部导航与高频补全 (22)
        'fa-plug-circle-exclamation': l('<path d="M9 7V3M15 7V3M6 7h12v3.5a6 6 0 0 1-6 6v0a6 6 0 0 1-6-6V7Z"/><circle cx="18" cy="18" r="3.5"/><path d="M18 16.5v1.5"/>'),
        'fa-plug-circle-check': l('<path d="M9 7V3M15 7V3M6 7h12v3.5a6 6 0 0 1-6 6v0a6 6 0 0 1-6-6V7Z"/><circle cx="18" cy="18" r="3.5"/><path d="m16.5 18 1 1 2-2"/>'),
        'fa-plug-circle-xmark': l('<path d="M9 7V3M15 7V3M6 7h12v3.5a6 6 0 0 1-6 6v0a6 6 0 0 1-6-6V7Z"/><circle cx="18" cy="18" r="3.5"/><path d="m16.8 16.8 2.4 2.4M19.2 16.8l-2.4 2.4"/>'),
        'fa-font': l('<path d="M6 19 12 5l6 14M8.2 14h7.6"/>'),
        'fa-book-atlas': l('<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="10" r="3.5"/><path d="M4 17h16"/>'),
        'fa-user-cog': l('<circle cx="10" cy="7.5" r="3.5"/><path d="M4 19c0-2.8 2.7-4.5 6-4.5"/><circle cx="17.5" cy="17.5" r="2.5"/>'),
        'fa-panorama': l('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m6 17 4-4.5 3 3 2.5-2.5L18 17"/>'),
        'fa-cubes': l('<path d="m12 3 4 2.3v4.4L12 12l-4-2.3V5.3L12 3ZM6 13l4 2.3v4.4L6 22l-4-2.3v-4.4L6 13Zm12 0 4 2.3v4.4L18 22l-4-2.3v-4.4L18 13Z"/>'),
        'fa-address-card': l('<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="10.5" r="2"/><path d="M6 15.5c.6-1.2 1.6-1.8 2.5-1.8s1.9.6 2.5 1.8M14 10h4M14 14h4"/>'),
        'fa-circle-chevron-up': l('<circle cx="12" cy="12" r="9"/><path d="m8.5 13.5 3.5-3.5 3.5 3.5"/>'),
        'fa-grip': l('<circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="12" cy="7" r="1.2" fill="currentColor"/><circle cx="17" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="17" cy="12" r="1.2" fill="currentColor"/><circle cx="7" cy="17" r="1.2" fill="currentColor"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/><circle cx="17" cy="17" r="1.2" fill="currentColor"/>'),
        'fa-window-maximize': l('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/>'),
        'fa-maximize': l('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
        'fa-circle-xmark': l('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>'),
        'fa-circle-exclamation': l('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>'),
        'fa-unlock': l('<rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 7.6-1.7"/>'),
        'fa-right-from-bracket': l('<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M15 16l4-4-4-4M19 12H9"/>'),
        'fa-recycle': l('<path d="m9 4 3 4-3 4M15 20l-3-4 3-4M4 14l4-3 4 3"/>'),
        'fa-file-circle-plus': l('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6M14 3l6 6v3M18 15v6M15 18h6"/>'),
        'fa-lightbulb': l('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1 1.2 1 2.1h5c0-.9.3-1.6 1-2.1A6 6 0 0 0 12 3Z"/>'),
        'fa-tags': l('<path d="M3 6a2 2 0 0 1 2-2h4.6a2 2 0 0 1 1.4.6l6.4 6.4a2 2 0 0 1 0 2.8l-3.6 3.6a2 2 0 0 1-2.8 0L4.6 11a2 2 0 0 1-.6-1.4V6Z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),
        'fa-database': l('<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>'),
        'fa-cloud-arrow-down': l('<path d="M7 18a4.5 4.5 0 0 1-.9-8.9A6 6 0 0 1 17.8 8a4 4 0 0 1 .7 7.9M12 12v7M9 16l3 3 3-3"/>'),

        // 7. 底部输入栏与快捷工具补全 (7)
        'fa-arrow-right': l('<path d="M5 12h14M13 6l6 6-6 6"/>'),
        'fa-user-secret': l('<path d="M4 9h16M7 9l1.5-5h7L17 9M12 13a4 4 0 0 0-4 4v2.5h8V17a4 4 0 0 0-4-4Z"/>'),
        'fa-circle-stop': l('<circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6" rx="1"/>'),
        'fa-ellipsis': l('<circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/>'),
        'fa-bolt': l('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>'),
        'fa-list': l('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),
        'fa-bookmark': l('<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4V4Z"/>'),

        // 8. 顶栏插件、选项弹窗与主题图标补全 (14)
        'fa-clock': l('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
        'fa-layer-group': l('<path d="m12 3 8 4.5-8 4.5-8-4.5L12 3ZM4 12l8 4.5 8-4.5M4 16.5l8 4.5 8-4.5"/>'),
        'fa-note-sticky': l('<path d="M5 3h14a2 2 0 0 1 2 2v10l-5 5H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M15 20v-5h5"/>'),
        'fa-scale-balanced': l('<path d="M12 3v17M7 20h10M4 7h16M4 7l3 7a3 3 0 0 1-6 0l3-7ZM20 7l3 7a3 3 0 0 1-6 0l3-7Z"/>'),
        'fa-pie-chart': l('<path d="M21 12A9 9 0 1 1 11 3v9h10Z"/><path d="M14.5 3.4A9 9 0 0 1 20.6 9.5H14.5V3.4Z"/>'),
        'fa-flag': l('<path d="M5 3v18M5 4h11l-2 4.5 2 4.5H5"/>'),
        'fa-people-group': l('<circle cx="12" cy="7" r="2.5"/><path d="M8.5 19v-2.5a3.5 3.5 0 0 1 7 0V19"/><circle cx="5.5" cy="9" r="2"/><path d="M3 19v-2a2.5 2.5 0 0 1 3-2.4"/><circle cx="18.5" cy="9" r="2"/><path d="M21 19v-2a2.5 2.5 0 0 0-3-2.4"/>'),
        'fa-comment': l('<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6a2 2 0 0 1 2-2Z"/>'),
        'fa-comment-dots': l('<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6a2 2 0 0 1 2-2Z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>'),
        'fa-address-book': l('<rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="9.5" r="2.5"/><path d="M8 17c.8-1.8 2.2-2.8 4-2.8s3.2 1 4 2.8"/>'),
        'fa-file-lines': l('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M8 12h8M8 16h6"/>'),
        'fa-wand-sparkles': l('<path d="m15 4 5 5L8 21l-5-5L15 4ZM12 7l5 5"/>'),
        'fa-moon': l('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>'),
        'fa-sun': l('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
        'fa-snowflake': l('<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/>'),

        // 9. 魔法棒扩展菜单与常用补全 (11)
        'fa-thumbtack': l('<path d="m15 3 6 6-3 2-1 4-5-5-6 6-2 1 1-2 6-6-5-5 4-1 2-3Z"/>'),
        'fa-paperclip': l('<path d="M21 11.5 11.8 20.7a5 5 0 0 1-7.1-7.1L14 4.3a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4L15 8"/>'),
        'fa-paintbrush': l('<path d="m18.5 3.5 2 2-7.5 7.5-2-2 7.5-7.5ZM9.5 12.5a3.5 3.5 0 0 0-5 3.2c0 1.4-.8 2.6-1.5 3.3h4.5a3.5 3.5 0 0 0 3.5-3.5c0-1.2-.6-2.3-1.5-3Z"/>'),
        'fa-language': l('<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>'),
        'fa-keyboard': l('<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M8 16h8"/>'),
        'fa-sd-card': l('<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7l2-4Z"/><path d="M9 7v3M12 7v3M15 7v3"/>'),
        'fa-radio': l('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M6 7 15 3"/><circle cx="8.5" cy="14" r="2.2"/><path d="M14 12h4M14 15.5h4"/>'),
        'fa-book-open-reader': l('<circle cx="12" cy="5.5" r="2.5"/><path d="M3 9.5a2 2 0 0 1 2.5-.5L12 11.5 18.5 9a2 2 0 0 1 2.5.5v8.5a2 2 0 0 1-1.3 1.9L12 22l-7.7-2.1A2 2 0 0 1 3 18V9.5Z"/>'),
        'fa-square-root-variable': l('<path d="M3 12h2.5l3 8 3.5-15H20M15 10l4 6M19 10l-4 6"/>'),
        'fa-1': l('<path d="M10 7l3-2v14M9 19h7"/>'),
        'fa-images': l('<rect x="7" y="4" width="14" height="12" rx="2.5"/><path d="M4 8v10a2 2 0 0 0 2 2h11"/>'),

        // 10. 消息扩展操作栏补全 (3)
        'fa-bullhorn': l('<path d="M18 4v14l-7-3H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5l7-3ZM7 15l1.5 4.5a1.2 1.2 0 0 0 2.2-.8L9.5 15"/>'),
        'fa-flag-checkered': l('<path d="M5 3v18M5 4h12l-2 4.5 2 4.5H5M9 4v9M13 4v9M5 8.5h10"/>'),
        'fa-code-branch': l('<circle cx="7" cy="6" r="2.2"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="8" r="2.2"/><path d="M7 8.2v7.6M17 10.2v1.3a3 3 0 0 1-3 3H7"/>'),
    },
};
