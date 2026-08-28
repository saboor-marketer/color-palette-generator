/**
 * Color Palette Generator - Main Application
 * A professional color palette generator with HEX, RGB, and HSL support
 */

// ============================================
// Utility Functions
// ============================================

/**
 * Generate a random HEX color
 * @returns {string} Random HEX color code (without #)
 */
function generateRandomHex() {
    const hexChars = '0123456789ABCDEF';
    let hex = '';
    for (let i = 0; i < 6; i++) {
        hex += hexChars[Math.floor(Math.random() * 16)];
    }
    return hex;
}

/**
 * Convert HEX to RGB
 * @param {string} hex - HEX color code (with or without #)
 * @returns {object} RGB values {r, g, b}
 */
function hexToRgb(hex) {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Parse the hex values
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return { r, g, b };
}

/**
 * Convert RGB to HSL
 * @param {number} r - Red value (0-255)
 * @param {number} g - Green value (0-255)
 * @param {number} b - Blue value (0-255)
 * @returns {object} HSL values {h, s, l}
 */
function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    
    if (max === min) {
        h = s = 0; // achromatic
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        
        switch (max) {
            case r:
                h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                break;
            case g:
                h = ((b - r) / d + 2) / 6;
                break;
            case b:
                h = ((r - g) / d + 4) / 6;
                break;
        }
    }
    
    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

/**
 * Calculate contrast color (black or white) based on background
 * @param {string} hex - HEX color code
 * @returns {string} 'black' or 'white' for optimal contrast
 */
function getContrastColor(hex) {
    const rgb = hexToRgb(hex);
    // Calculate luminance
    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return luminance > 0.5 ? 'black' : 'white';
}

/**
 * Validate HEX color code
 * @param {string} hex - HEX color code to validate
 * @returns {boolean} True if valid, false otherwise
 */
function isValidHex(hex) {
    const hexPattern = /^#?([0-9A-Fa-f]{6})$/;
    return hexPattern.test(hex);
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} True if successful
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
}

// ============================================
// Application State
// ============================================

const AppState = {
    currentPalette: [],
    lockedColors: new Set(),
    savedPalettes: []
};

// ============================================
// DOM Elements
// ============================================

const elements = {
    // Random Color Section
    randomColorPreview: document.getElementById('randomColorPreview'),
    randomHexCode: document.getElementById('randomHexCode'),
    copyRandomColor: document.getElementById('copyRandomColor'),
    generateRandomColor: document.getElementById('generateRandomColor'),
    
    // Custom Color Section
    customColorPreview: document.getElementById('customColorPreview'),
    customHexInput: document.getElementById('customHexInput'),
    applyCustomColor: document.getElementById('applyCustomColor'),
    hexError: document.getElementById('hexError'),
    customColorInfo: document.getElementById('customColorInfo'),
    
    // Palette Section
    paletteContainer: document.getElementById('paletteContainer'),
    generatePalette: document.getElementById('generatePalette'),
    savePalette: document.getElementById('savePalette'),
    addColor: document.getElementById('addColor'),
    viewSavedPalettes: document.getElementById('viewSavedPalettes'),
    
    // Saved Palettes Section
    savedPalettesContainer: document.getElementById('savedPalettesContainer'),
    
    // Toasts
    copyToast: document.getElementById('copyToast'),
    saveToast: document.getElementById('saveToast'),
    deleteToast: document.getElementById('deleteToast'),
    errorToast: document.getElementById('errorToast')
};

// ============================================
// Toast Notifications
// ============================================

/**
 * Show a toast notification
 * @param {string} toastId - ID of the toast element
 */
function showToast(toastId) {
    const toastElement = document.getElementById(toastId);
    if (toastElement) {
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
    }
}

// ============================================
// Random Color Generator
// ============================================

/**
 * Generate and display a random color
 */
function generateRandomColor() {
    const hex = generateRandomHex();
    elements.randomColorPreview.style.backgroundColor = `#${hex}`;
    elements.randomHexCode.value = hex;
}

/**
 * Copy random color HEX code
 */
async function copyRandomColorCode() {
    const hex = elements.randomHexCode.value;
    const success = await copyToClipboard(`#${hex}`);
    if (success) {
        showToast('copyToast');
    }
}

// ============================================
// Custom Color Input
// ============================================

/**
 * Apply custom color from input
 */
function applyCustomColor() {
    const hexInput = elements.customHexInput.value.trim();
    
    if (!isValidHex(hexInput)) {
        elements.hexError.style.display = 'block';
        elements.customHexInput.classList.add('is-invalid');
        return;
    }
    
    // Remove # if present
    const hex = hexInput.replace('#', '');
    
    // Update preview
    elements.customColorPreview.style.backgroundColor = `#${hex}`;
    
    // Hide error
    elements.hexError.style.display = 'none';
    elements.customHexInput.classList.remove('is-invalid');
    elements.customHexInput.classList.add('is-valid');
    
    // Display color info
    displayColorInfo(hex, elements.customColorInfo);
}

/**
 * Display color information (HEX, RGB, HSL)
 * @param {string} hex - HEX color code
 * @param {HTMLElement} container - Container to display info
 */
function displayColorInfo(hex, container) {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    
    container.innerHTML = `
        <p><strong>HEX:</strong> <span>#${hex.toUpperCase()}</span></p>
        <p><strong>RGB:</strong> <span>rgb(${rgb.r}, ${rgb.g}, ${rgb.b})</span></p>
        <p><strong>HSL:</strong> <span>hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)</span></p>
    `;
}

// ============================================
// Color Palette Generator
// ============================================

/**
 * Generate a color palette with 5-6 colors
 */
function generatePalette() {
    const paletteSize = 5;
    const newPalette = [];
    
    for (let i = 0; i < paletteSize; i++) {
        // Check if this position is locked
        if (AppState.lockedColors.has(i) && AppState.currentPalette[i]) {
            newPalette.push(AppState.currentPalette[i]);
        } else {
            newPalette.push(generateRandomHex());
        }
    }
    
    AppState.currentPalette = newPalette;
    renderPalette();
}

/**
 * Render the current palette
 */
function renderPalette() {
    elements.paletteContainer.innerHTML = '';
    
    AppState.currentPalette.forEach((hex, index) => {
        const colorCard = createColorCard(hex, index);
        elements.paletteContainer.appendChild(colorCard);
    });
}

/**
 * Create a color card element
 * @param {string} hex - HEX color code
 * @param {number} index - Index in palette
 * @returns {HTMLElement} Color card element
 */
function createColorCard(hex, index) {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const textColor = getContrastColor(hex);
    const isLocked = AppState.lockedColors.has(index);
    
    const card = document.createElement('div');
    card.className = `palette-color ${isLocked ? 'locked' : ''}`;
    card.style.backgroundColor = `#${hex}`;
    card.style.color = textColor === 'white' ? '#fff' : '#2d3436';
    
    card.innerHTML = `
        <div class="palette-color-info">
            <div class="hex-code">#${hex.toUpperCase()}</div>
            <div class="rgb-value">RGB(${rgb.r}, ${rgb.g}, ${rgb.b})</div>
            <div class="hsl-value">HSL(${hsl.h}, ${hsl.s}%, ${hsl.l}%)</div>
        </div>
        <div class="palette-color-actions">
            <button class="btn-copy" title="Copy HEX code" data-hex="${hex}">
                <i class="bi bi-clipboard"></i>
            </button>
            <button class="btn-lock ${isLocked ? 'locked' : ''}" title="${isLocked ? 'Unlock' : 'Lock'} color" data-index="${index}">
                <i class="bi ${isLocked ? 'bi-lock-fill' : 'bi-unlock'}"></i>
            </button>
            <button class="btn-remove" title="Remove color" data-index="${index}">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `;
    
    // Add click to copy functionality
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            copyColorCode(hex);
        }
    });
    
    // Add button event listeners
    const copyBtn = card.querySelector('.btn-copy');
    const lockBtn = card.querySelector('.btn-lock');
    const removeBtn = card.querySelector('.btn-remove');
    
    copyBtn.addEventListener('click', () => copyColorCode(hex));
    lockBtn.addEventListener('click', () => toggleLock(index));
    removeBtn.addEventListener('click', () => removeColor(index));
    
    return card;
}

/**
 * Copy color code to clipboard
 * @param {string} hex - HEX color code
 */
async function copyColorCode(hex) {
    const success = await copyToClipboard(`#${hex}`);
    if (success) {
        showToast('copyToast');
    }
}

/**
 * Toggle lock state of a color
 * @param {number} index - Index of color in palette
 */
function toggleLock(index) {
    if (AppState.lockedColors.has(index)) {
        AppState.lockedColors.delete(index);
    } else {
        AppState.lockedColors.add(index);
    }
    renderPalette();
}

/**
 * Remove a color from the palette
 * @param {number} index - Index of color to remove
 */
function removeColor(index) {
    AppState.currentPalette.splice(index, 1);
    AppState.lockedColors.delete(index);
    
    // Update locked indices
    const newLockedColors = new Set();
    AppState.lockedColors.forEach(lockedIndex => {
        if (lockedIndex > index) {
            newLockedColors.add(lockedIndex - 1);
        } else if (lockedIndex < index) {
            newLockedColors.add(lockedIndex);
        }
    });
    AppState.lockedColors = newLockedColors;
    
    renderPalette();
}

/**
 * Add a new random color to the palette
 */
function addNewColor() {
    if (AppState.currentPalette.length >= 10) {
        showToast('errorToast');
        return;
    }
    
    AppState.currentPalette.push(generateRandomHex());
    renderPalette();
}

// ============================================
// Palette Management (Save/Load/Delete)
// ============================================

/**
 * Save current palette to localStorage
 */
function savePalette() {
    if (AppState.currentPalette.length === 0) {
        showToast('errorToast');
        return;
    }
    
    const palette = {
        id: Date.now(),
        colors: [...AppState.currentPalette],
        date: new Date().toLocaleDateString()
    };
    
    AppState.savedPalettes.push(palette);
    localStorage.setItem('savedPalettes', JSON.stringify(AppState.savedPalettes));
    
    renderSavedPalettes();
    showToast('saveToast');
}

/**
 * Load saved palettes from localStorage
 */
function loadSavedPalettes() {
    const saved = localStorage.getItem('savedPalettes');
    if (saved) {
        AppState.savedPalettes = JSON.parse(saved);
        renderSavedPalettes();
    }
}

/**
 * Render saved palettes
 */
function renderSavedPalettes() {
    if (AppState.savedPalettes.length === 0) {
        elements.savedPalettesContainer.innerHTML = `
            <p class="text-muted">No saved palettes yet. Save your favorite palettes to see them here!</p>
        `;
        return;
    }
    
    elements.savedPalettesContainer.innerHTML = '';
    
    AppState.savedPalettes.forEach(palette => {
        const paletteCard = createSavedPaletteCard(palette);
        elements.savedPalettesContainer.appendChild(paletteCard);
    });
}

/**
 * Create a saved palette card element
 * @param {object} palette - Palette object
 * @returns {HTMLElement} Saved palette card element
 */
function createSavedPaletteCard(palette) {
    const card = document.createElement('div');
    card.className = 'saved-palette-card';
    
    const colorsHtml = palette.colors.map(hex => 
        `<div class="saved-palette-color" style="background-color: #${hex};" title="#${hex}"></div>`
    ).join('');
    
    card.innerHTML = `
        <div class="saved-palette-colors">
            ${colorsHtml}
        </div>
        <div class="saved-palette-info">
            <p><strong>Saved:</strong> ${palette.date}</p>
            <p><strong>Colors:</strong> ${palette.colors.length}</p>
        </div>
        <div class="saved-palette-actions">
            <button class="btn btn-primary btn-load" data-id="${palette.id}">
                <i class="bi bi-arrow-clockwise me-1"></i> Load
            </button>
            <button class="btn btn-danger btn-delete" data-id="${palette.id}">
                <i class="bi bi-trash me-1"></i> Delete
            </button>
        </div>
    `;
    
    // Add event listeners
    const loadBtn = card.querySelector('.btn-load');
    const deleteBtn = card.querySelector('.btn-delete');
    
    loadBtn.addEventListener('click', () => loadPalette(palette.id));
    deleteBtn.addEventListener('click', () => deletePalette(palette.id));
    
    return card;
}

/**
 * Load a saved palette
 * @param {number} paletteId - ID of palette to load
 */
function loadPalette(paletteId) {
    const palette = AppState.savedPalettes.find(p => p.id === paletteId);
    if (palette) {
        AppState.currentPalette = [...palette.colors];
        AppState.lockedColors.clear();
        renderPalette();
        
        // Scroll to palette section
        elements.paletteContainer.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Delete a saved palette
 * @param {number} paletteId - ID of palette to delete
 */
function deletePalette(paletteId) {
    AppState.savedPalettes = AppState.savedPalettes.filter(p => p.id !== paletteId);
    localStorage.setItem('savedPalettes', JSON.stringify(AppState.savedPalettes));
    renderSavedPalettes();
    showToast('deleteToast');
}

/**
 * Scroll to saved palettes section
 */
function scrollToSavedPalettes() {
    elements.savedPalettesContainer.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// Keyboard Interactions
// ============================================

/**
 * Handle keyboard events
 * @param {KeyboardEvent} event - Keyboard event
 */
function handleKeyboard(event) {
    // Spacebar to generate new palette
    if (event.code === 'Space' && event.target.tagName !== 'INPUT') {
        event.preventDefault();
        generatePalette();
    }
}

// ============================================
// Event Listeners
// ============================================

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
    // Random Color Section
    elements.generateRandomColor.addEventListener('click', generateRandomColor);
    elements.copyRandomColor.addEventListener('click', copyRandomColorCode);
    
    // Custom Color Section
    elements.applyCustomColor.addEventListener('click', applyCustomColor);
    elements.customHexInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyCustomColor();
        }
    });
    elements.customHexInput.addEventListener('input', () => {
        elements.hexError.style.display = 'none';
        elements.customHexInput.classList.remove('is-invalid');
    });
    
    // Palette Section
    elements.generatePalette.addEventListener('click', generatePalette);
    elements.savePalette.addEventListener('click', savePalette);
    elements.addColor.addEventListener('click', addNewColor);
    elements.viewSavedPalettes.addEventListener('click', scrollToSavedPalettes);
    
    // Keyboard events
    document.addEventListener('keydown', handleKeyboard);
}

// ============================================
// Initialization
// ============================================

/**
 * Initialize the application
 */
function initializeApp() {
    // Initialize event listeners
    initializeEventListeners();
    
    // Generate initial random color
    generateRandomColor();
    
    // Generate initial palette
    generatePalette();
    
    // Load saved palettes
    loadSavedPalettes();
    
    // Set initial custom color preview
    elements.customColorPreview.style.backgroundColor = '#FFFFFF';
}

// ============================================
// Start Application
// ============================================

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
