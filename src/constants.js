export const EXTENSION_NAME = 'st-icon-pack';
export const SETTINGS_KEY = 'stIconPack';
export const STYLE_ELEMENT_ID = 'st-icon-pack-override';

export const BUILTIN_PACK_IDS = {
    NATIVE: 'native',
    MINGCUTE_FILL: 'mingcute-fill',
    ICONSAX_BULK: 'iconsax-bulk',
    SOLAR_BOLD: 'solar-bold',
    HUGEICONS_STROKE: 'hugeicons-stroke',
    ICONPARK_OUTLINE: 'iconpark-outline',
};

/**
 * Preset SillyTavern UI regions for visual toggle (enable/exclude) and per-region icon scaling.
 */
export const PRESET_REGIONS = [
    {
        id: 'topbar',
        label: '顶部导航栏',
        selectors: ['#top-settings-holder'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
    {
        id: 'left_send',
        label: '左下角功能区（三条杠 / 魔法棒）',
        selectors: ['#leftSendForm'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
    {
        id: 'right_send',
        label: '右下角发送区（发送 / 继续 / 停止）',
        selectors: ['#rightSendForm'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
    {
        id: 'mes_actions',
        label: '聊天消息操作栏',
        selectors: ['.mes_buttons', '.extraMesButtons'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
    {
        id: 'drawers',
        label: '扩展列表与折叠箭头',
        selectors: ['#extensions_settings', '#extensions_settings2', '.inline-drawer-icon'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
    {
        id: 'qr_bar',
        label: 'QR 助手（快速回复栏）',
        selectors: ['#qr--bar', '.qr--buttons'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
    {
        id: 'popups',
        label: '菜单与扩展弹窗',
        selectors: ['#options', '#extensionsMenu'],
        defaultEnabled: true,
        defaultScale: 1.0,
    },
];

export const DEFAULT_REGION_SETTINGS = Object.fromEntries(
    PRESET_REGIONS.map((r) => [r.id, { enabled: r.defaultEnabled, scale: r.defaultScale }]),
);

export const DEFAULT_SETTINGS = {
    activePackId: BUILTIN_PACK_IDS.MINGCUTE_FILL,
    scale: 1.0,
    topbarActiveText: false,
    customTopbarLabels: {},
    regions: structuredClone(DEFAULT_REGION_SETTINGS),
    excludeSelectors: '',
    customPacks: {},
};

/**
 * Short 2-char labels for SillyTavern topbar icons when `topbarActiveText` is enabled.
 * Unknown/future plugins automatically fall back to `attr(title)`.
 */
export const TOPBAR_LABELS = {
    'fa-sliders': '预设',
    'fa-plug-circle-exclamation': 'API',
    'fa-plug-circle-check': 'API',
    'fa-plug-circle-xmark': 'API',
    'fa-font': '格式',
    'fa-book-atlas': '世界',
    'fa-user-cog': '用户',
    'fa-user-gear': '用户',
    'fa-panorama': '背景',
    'fa-cubes': '扩展',
    'fa-clock': '时间',
    'fa-face-smile': '人设',
    'fa-address-card': '角色',
    'fa-layer-group': '角色库',
};

/**
 * FontAwesome utility/modifier classes that are NOT icon names.
 */
export const FA_UTILITY_CLASSES = new Set([
    'fa',
    'fa-solid',
    'fa-regular',
    'fa-light',
    'fa-thin',
    'fa-duotone',
    'fa-brands',
    'fa-sharp',
    'fa-classic',
    'fa-fw',
    'fa-ul',
    'fa-li',
    'fa-border',
    'fa-pull-left',
    'fa-pull-right',
    'fa-spin',
    'fa-spin-pulse',
    'fa-spin-reverse',
    'fa-pulse',
    'fa-beat',
    'fa-beat-fade',
    'fa-bounce',
    'fa-fade',
    'fa-flip',
    'fa-shake',
    'fa-bounce',
    'fa-stack',
    'fa-stack-1x',
    'fa-stack-2x',
    'fa-inverse',
    'fa-xs',
    'fa-sm',
    'fa-lg',
    'fa-xl',
    'fa-2xl',
    'fa-1x',
    'fa-2x',
    'fa-3x',
    'fa-4x',
    'fa-5x',
    'fa-6x',
    'fa-7x',
    'fa-8x',
    'fa-9x',
    'fa-10x',
    'fa-rotate-90',
    'fa-rotate-180',
    'fa-rotate-270',
    'fa-rotate-by',
    'fa-flip-horizontal',
    'fa-flip-vertical',
    'fa-flip-both',
    'fa-sr-only',
    'fa-sr-only-focusable',
]);
