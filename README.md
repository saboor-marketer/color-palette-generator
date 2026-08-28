# Color Palette Generator

A professional, modern, and fully functional Color Hex Code and Color Palette Generator web application. Built with HTML5, CSS3, Vanilla JavaScript (ES6+), and Bootstrap 5.

![Color Palette Generator](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

## Features

### 🎨 Random Color Generator
- Generate random HEX colors with a single click
- Display HEX code clearly with copy functionality
- Success toast notification after copying

### 🖼️ Color Palette Generator
- Generate palettes containing 5 complementary colors
- Each color displays:
  - Color preview
  - HEX code
  - RGB value
  - HSL value
- Copy individual color codes with one click
- Generate new palettes with the "Generate New Palette" button

### ✏️ Custom Color Input
- Enter valid HEX codes manually
- Real-time input validation
- Error messages for invalid HEX values
- Dynamic color preview update
- Automatic display of HEX, RGB, and HSL values

### 🔧 Palette Management
- **Lock/Unlock Colors**: Lock individual colors to keep them unchanged when generating new palettes
- **Remove Colors**: Delete specific colors from the palette
- **Add Colors**: Add new random colors to the palette
- **Save Palettes**: Save favorite palettes using `localStorage`
- **View Saved Palettes**: Browse and manage your saved color palettes
- **Delete Palettes**: Remove saved palettes you no longer need

### ✨ Advanced UI/UX
- Modern gradient background with glassmorphism design
- Smooth CSS transitions and hover effects
- Fully responsive layout for mobile, tablet, and desktop
- Bootstrap 5 components for consistent styling
- Accessible buttons with proper labels and keyboard support
- Bootstrap Toast notifications for user feedback

### 🎯 Color Information
- Automatic calculation and display of:
  - HEX color code
  - RGB values
  - HSL values
- Smart text color contrast (black or white) based on background color for optimal readability

### ⌨️ Keyboard Interaction
- Press **Spacebar** to generate a new palette instantly
- Locked colors remain unchanged when using keyboard shortcuts

## Project Structure

```
color-palette-generator/
│
├── index.html          # Main HTML file with semantic structure
├── css/
│   └── style.css       # Custom CSS with glassmorphism and responsive design
├── js/
│   └── app.js          # Core JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start generating beautiful color palettes!

Alternatively, you can use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server installed)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Usage

### Generate Random Color
1. Click the "Generate Random Color" button
2. The random color preview and HEX code will appear
3. Click the clipboard icon to copy the HEX code

### Create Color Palette
1. Click "Generate New Palette" to create a 5-color palette
2. Each color card shows HEX, RGB, and HSL values
3. Click on any color card to copy its HEX code
4. Use the action buttons on each color to:
   - Copy the color code
   - Lock/unlock the color
   - Remove the color

### Use Custom Color
1. Enter a 6-digit HEX code (e.g., `FF5733`)
2. Click the checkmark button or press Enter
3. The color preview and information will update
4. Invalid codes will show an error message

### Manage Palettes
- **Lock Colors**: Click the lock icon to keep a color when generating new palettes
- **Add Color**: Click "Add Color" to add a new random color to the palette
- **Save Palette**: Click "Save Palette" to save the current palette to localStorage
- **View Saved**: Click "View Saved Palettes" to see your saved palettes
- **Load Palette**: Click "Load" on a saved palette to restore it
- **Delete Palette**: Click "Delete" to remove a saved palette

### Keyboard Shortcuts
- **Spacebar**: Generate a new palette (works when not typing in an input field)

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Vanilla JavaScript with modern syntax
- **Bootstrap 5.3.2**: UI framework for responsive components
- **Bootstrap Icons**: Icon library for UI elements

### Key Functions

#### Color Conversion
- `hexToRgb()`: Convert HEX to RGB values
- `rgbToHsl()`: Convert RGB to HSL values
- `getContrastColor()`: Calculate optimal text color (black/white) based on background

#### Color Generation
- `generateRandomHex()`: Generate random HEX color codes
- `generatePalette()`: Create color palettes with lock support

#### Utility Functions
- `isValidHex()`: Validate HEX color codes
- `copyToClipboard()`: Copy text to clipboard using Clipboard API
- `showToast()`: Display Bootstrap toast notifications

### Browser Compatibility
- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Opera: ✅ Fully supported

### LocalStorage
The application uses `localStorage` to persist saved palettes. Data is stored locally in the browser and will persist across sessions.

## Features Breakdown

### Color Formats Supported
- **HEX**: 6-digit hexadecimal color codes (e.g., `#FF5733`)
- **RGB**: Red, Green, Blue values (e.g., `rgb(255, 87, 51)`)
- **HSL**: Hue, Saturation, Lightness (e.g., `hsl(11, 100%, 60%)`)

### Accessibility Features
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast text based on background color
- Focus states for all interactive elements

### Responsive Design
- Mobile-first approach
- Breakpoints at 576px, 768px, and 992px
- Flexible grid layout for palette cards
- Touch-friendly button sizes

## Code Quality

### JavaScript Best Practices
- Modular function structure
- Clear separation of concerns
- Comprehensive error handling
- No inline JavaScript
- Well-commented code

### CSS Best Practices
- CSS custom properties for theming
- BEM-like naming convention
- Responsive design with media queries
- Smooth transitions and animations
- No inline CSS

### HTML Best Practices
- Semantic HTML5 elements
- Proper heading hierarchy
- Accessible form labels
- Meaningful alt text where applicable

## Browser DevTools

The application includes console logging for debugging. Open your browser's Developer Tools (F12) to view:
- Color conversion calculations
- Event listener triggers
- LocalStorage operations
- Error messages

## Future Enhancements

Potential features for future versions:
- Export palettes as CSS/JSON
- Import palettes from external sources
- Color harmony rules (complementary, analogous, triadic)
- Gradient generator
- Color blindness simulation
- Dark mode toggle
- Palette sharing via URL
- Undo/redo functionality

## License

This project is open source and available for personal and commercial use.

## Credits

Built with:
- [Bootstrap 5](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Vanilla JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## Support

For issues, questions, or suggestions, please refer to the project repository or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: August 2026
