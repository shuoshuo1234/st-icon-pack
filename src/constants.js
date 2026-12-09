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
    TABLER_OUTLINE: 'tabler-outline',
    TABLER_SOLID: 'tabler-solid',
    BOOTSTRAP_SOLID: 'bootstrap-solid',
    PHOSPHOR_THIN: 'phosphor-thin',
    PHOSPHOR_BOLD: 'phosphor-bold',
    PHOSPHOR_FILL: 'phosphor-fill',
    MINGCUTE_LINE: 'mingcute-line',
    SOLAR_LINEAR: 'solar-linear',
    PIXELART: 'pixelart',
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

/**
 * 同一图标项目的多套风格。
 * 面板里把它们合并成「一张卡片」，卡片右侧用分段开关切换 —— 这样同一个项目
 * 的实心版 / 线条版不会各占一行，选起来也更直观。
 * 没有出现在这里的包各自独立成卡。
 */
export const PACK_FAMILIES = [
    {
        id: 'mingcute',
        label: 'MingCute',
        note: '官方 4,542 个（实心 2,271 + 线条 2,271）',
        variants: [
            { id: 'mingcute-line', label: '线条' },
            { id: 'mingcute-fill', label: '实心' },
        ],
    },
    {
        id: 'solar',
        label: 'Solar',
        note: '官方 10,401 个（5 种字重）',
        variants: [
            { id: 'solar-linear', label: '线条' },
            { id: 'solar-bold', label: '实心' },
        ],
    },
    {
        id: 'tabler',
        label: 'Tabler',
        note: '线条 5,543 · 实心 1,373',
        variants: [
            { id: 'tabler-outline', label: '线条' },
            { id: 'tabler-solid', label: '实心' },
        ],
    },
    {
        id: 'phosphor',
        label: 'Phosphor',
        note: '6 种字重，取 3 种',
        variants: [
            { id: 'phosphor-thin', label: '细线' },
            { id: 'phosphor-bold', label: '粗线' },
            { id: 'phosphor-fill', label: '实心' },
        ],
    },
];

/**
 * 没有风格切换的内置包，右侧静态标出它本身是实心还是线条，
 * 这样每张卡片右侧都有一个「风格位」，视觉统一又不会说错。
 * 未列出的内置包默认按「实心」显示。
 */
export const PACK_STYLE_LABELS = {
    'hugeicons-stroke': '线条',
    'iconpark-outline': '线条',
};

export const DEFAULT_REGION_SETTINGS = Object.fromEntries(
    PRESET_REGIONS.map((r) => [r.id, { enabled: r.defaultEnabled, scale: r.defaultScale }]),
);

export const DEFAULT_SETTINGS = {
    activePackId: BUILTIN_PACK_IDS.MINGCUTE_FILL,
    // 每个图标项目各自记住上一次选的风格（familyId → packId）。
    // 只有 activePackId 一个值是不够的：切到别的库时，上一个库的开关就会退回默认档。
    packFamilyVariants: {},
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
