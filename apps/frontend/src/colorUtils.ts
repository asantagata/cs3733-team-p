export function getDefaultColor(): string {
    const cssDefault = getComputedStyle(document.documentElement)
        .getPropertyValue('--default-accent-base')
        .trim();

    return cssDefault;
}

export function storeColor(baseColor: string) {
    localStorage.setItem('user-accent-base', baseColor);
}

export function getStoredColor(): string | null {
    return localStorage.getItem('user-accent-base');
}

export function generatePalette(baseColor: string): Record<string, string> {
    // Convert hex to RGB for manipulation
    const hexToRgb = (hex: string): [number, number, number] => {
        // Handle CSS variables that might return rgb() format
        if (hex.startsWith('rgb')) {
            const rgbValues = hex.match(/\d+/g);
            if (rgbValues && rgbValues.length >= 3) {
                return [parseInt(rgbValues[0]), parseInt(rgbValues[1]), parseInt(rgbValues[2])];
            }
        }

        // Handle hex format
        const cleanHex = hex.startsWith('#') ? hex.slice(1) : hex;
        const r = parseInt(cleanHex.slice(0, 2), 16);
        const g = parseInt(cleanHex.slice(2, 4), 16);
        const b = parseInt(cleanHex.slice(4, 6), 16);
        return [r, g, b];
    };

    // Convert RGB back to hex
    const rgbToHex = (r: number, g: number, b: number): string => {
        return `#${Math.round(r).toString(16).padStart(2, '0')}${Math.round(g).toString(16).padStart(2, '0')}${Math.round(b).toString(16).padStart(2, '0')}`;
    };

    // Lighten or darken a color by a factor
    const adjustColor = (rgb: [number, number, number], factor: number): string => {
        const [r, g, b] = rgb;
        if (factor > 1) {
            // Lighten
            return rgbToHex(
                r + (255 - r) * (factor - 1),
                g + (255 - g) * (factor - 1),
                b + (255 - b) * (factor - 1)
            );
        } else {
            // Darken
            return rgbToHex(r * factor, g * factor, b * factor);
        }
    };

    const baseRgb = hexToRgb(baseColor);

    // Adjustment factors for each shade level
    const factors = {
        '50': 1.9, // Lightest
        '100': 1.7,
        '200': 1.5,
        '300': 1.3,
        '400': 1.1,
        '500': 1.0, // Base color
        '600': 0.85,
        '700': 0.7,
        '800': 0.55,
        '900': 0.4,
        '950': 0.25, // Darkest
    };

    const palette: Record<string, string> = {};
    for (const [shade, factor] of Object.entries(factors)) {
        palette[shade] = adjustColor(baseRgb, factor);
    }

    return palette;
}

export function applyPalette(palette: Record<string, string>) {
    for (const [shade, color] of Object.entries(palette)) {
        document.documentElement.style.setProperty(`--color-accent-${shade}`, color);
    }
}

export function storePalette(palette: Record<string, string>) {
    localStorage.setItem('user-accent-palette', JSON.stringify(palette));
}

export function getStoredPalette(): Record<string, string> {
    const paletteJson = localStorage.getItem('user-accent-palette');

    if (paletteJson) {
        try {
            return JSON.parse(paletteJson);
        } catch (e) {
            console.error('Failed to parse saved color palette', e);
        }
    }

    // If no palette exists, try to generate from saved base color
    const baseColor = getStoredColor();
    if (baseColor) {
        const newPalette = generatePalette(baseColor);
        storePalette(newPalette);
        return newPalette;
    }

    // If all else fails, use the default from CSS and store it
    const defaultColor = getDefaultColor();
    const defaultPalette = generatePalette(defaultColor);
    // Store the default palette to avoid recalculating it next time
    storeColor(defaultColor);
    storePalette(defaultPalette);
    return defaultPalette;
}

export function initializeTheme() {
    const palette = getStoredPalette();
    applyPalette(palette);
}

export function resetToDefaultTheme() {
    const defaultColor = getDefaultColor();
    const defaultPalette = generatePalette(defaultColor);
    applyPalette(defaultPalette);
    storeColor(defaultColor);
    storePalette(defaultPalette);
}
