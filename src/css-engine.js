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
            `  content: "" !important;`,
            `  display: inline-block !important;`,
            `  width: calc(1.01em * var(--st-icon-pack-scale, 1)) !important;`,
            `  height: calc(1.01em * var(--st-icon-pack-scale, 1)) !important;`,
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
            const combined = (safeGlobalScale * regionScale).toFixed(3);
            lines.push(`${region.selectors.join(', ')} { --st-icon-pack-scale: ${combined}; }`);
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
        lines.push(`  content: var(--fa, revert) !important;`);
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
            `  max-width: 3.4em !important;`,
            `  overflow: hidden !important;`,
            `  text-overflow: ellipsis !important;`,
            `  color: var(--SmartThemeQuoteColor, var(--SmartThemeBodyColor, inherit)) !important;`,
            `  background-color: transparent !important;`,
            `  -webkit-mask: none !important;`,
            `  mask: none !important;`,
            `}`,
            `#API-status-top.drawer-icon.openIcon::before { content: "API" !important; max-width: none !important; text-overflow: clip !important; }`,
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

/**
 * Apply or remove the `#st-icon-pack-override` <style> tag in <head>.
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
        return;
    }

    const cssText = buildOverrideCss(pack, globalScale, regionSettings, excludeSelectorsRaw, options);
    if (!cssText) {
        if (styleEl) styleEl.remove();
        return;
    }

    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = STYLE_ELEMENT_ID;
        document.head.appendChild(styleEl);
    }

    styleEl.textContent = cssText;
}
