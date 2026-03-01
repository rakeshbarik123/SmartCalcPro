# SmartCalc Pro - Professional Web Calculator

![SmartCalc Pro Logo](data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9InVybCgjZ3JhZDApIi8+Cjx0ZXh0IHg9IjMyIiB5PSI0MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U0M8L3RleHQ+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQwIiB4MT0iMCIgeTE9IjAiIHgyPSI2NCIgeTI9IjY0Ij4KPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzY0ZmZkYSIvPgo8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwODkxYjIiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K)

A modern, feature-rich web calculator built with vanilla HTML, CSS, and JavaScript. SmartCalc Pro delivers a professional calculation experience with a beautiful UI, comprehensive keyboard support, and robust privacy features.

## ✨ Features

### Core Calculator
- **Arithmetic Operations**: Addition, subtraction, multiplication, division, and percentage calculations
- **Decimal Support**: Full floating-point number support with intelligent formatting
- **Expression Building**: Build complex expressions before calculating
- **Error Prevention**: Intelligent validation prevents invalid expressions and division by zero
- **Safe Evaluation**: No use of `eval()` - secure calculation engine

### User Interface
- **Modern Design**: Beautiful glassmorphism UI with smooth animations
- **Dark & Light Themes**: Automatic system preference detection with manual override
- **Responsive Layout**: Optimized for all devices from mobile phones to desktop computers
- **Touch Optimized**: Perfect button sizing and spacing for touch interaction
- **Accessibility**: Full keyboard navigation and screen reader support

### Advanced Features
- **Calculation History**: Automatically saves last 20 calculations
- **Local Storage**: Persistent history and theme preferences
- **Keyboard Shortcuts**: Comprehensive keyboard support for power users
- **Offline Ready**: Works completely offline after initial load
- **Privacy First**: No data collection, no analytics, no tracking

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge, Opera)
- No additional software required

### Installation
1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start calculating!

### No Build Process Required
SmartCalc Pro is built with vanilla web technologies - no compilation, bundling, or build tools needed. Just open the HTML file and it works!

## 📱 Usage

### Basic Operations
```
15 + 25 = 40
100 × 2.5 = 250
50 - 15 = 35
100 ÷ 4 = 25
25% of 200 = 50
```

### Keyboard Shortcuts
| Key | Function |
|-----|----------|
| 0-9 | Numbers |
| + - * / | Operators |
| Enter | Calculate |
| Space | Calculate |
| Escape | Clear All |
| Backspace | Delete |
| . | Decimal Point |
| % | Percentage |
| x, X | Multiply |

### History Management
- **Auto-Save**: All calculations automatically saved
- **Click to Load**: Click any history item to reload
- **Clear History**: Remove all saved calculations
- **Persistent**: History survives browser restarts

## 🏗️ Architecture

### Project Structure
```
SmartCalc Pro/
├── index.html                 # Main application page
├── assets/
│   ├── css/
│   │   ├── variables.css      # CSS variables and design system
│   │   ├── main.css          # Main layout and base styles
│   │   ├── calculator.css    # Calculator-specific styles
│   │   └── responsive.css    # Mobile-first responsive design
│   └── js/
│       ├── app.js            # Application controller
│       ├── calculator.js     # Core calculation engine
│       ├── keyboard.js       # Keyboard input manager
│       ├── history.js        # History management
│       └── theme.js          # Theme system
├── components/
│   ├── navbar.html          # Navigation component
│   ├── footer.html          # Footer component
│   └── calculator-ui.html   # Calculator interface
├── pages/
│   ├── about.html           # About page
│   ├── help.html            # Help documentation
│   └── privacy.html         # Privacy policy
└── README.md               # This file
```

### Technology Stack
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern CSS with variables, grid, and flexbox
- **Vanilla JavaScript**: ES6+ with modular architecture
- **LocalStorage API**: Client-side data persistence
- **No Frameworks**: Zero dependencies for maximum compatibility

### JavaScript Modules

#### App Controller (`app.js`)
- Application initialization and lifecycle management
- Component loading and error handling
- Global function binding for inline event handlers
- Notification system for user feedback

#### Calculator Engine (`calculator.js`)
- Core calculation logic with safe expression evaluation
- Input validation and error prevention
- Display management and formatting
- Button event handling and animations

#### Keyboard Manager (`keyboard.js`)
- Comprehensive keyboard input handling
- Key mapping and normalization
- Visual feedback for key presses
- Accessibility support

#### History Manager (`history.js`)
- Calculation history storage and retrieval
- LocalStorage management with error handling
- History UI rendering and interaction
- Import/export functionality

#### Theme Manager (`theme.js`)
- Dark/light theme switching
- System preference detection
- Theme persistence and restoration
- CSS variable management

## 🎨 Design System

### CSS Architecture
- **Variables.css**: Global design tokens (colors, typography, spacing)
- **Main.css**: Layout system, navbar, footer, base styles
- **Calculator.css**: Calculator-specific UI components
- **Responsive.css**: Mobile-first responsive design

### Color Palette
- **Dark Mode**: Deep blues and teals with high contrast
- **Light Mode**: Clean whites and blues with professional appearance
- **Accent Colors**: Vibrant teal for interactive elements
- **Semantic Colors**: Clear visual hierarchy and feedback

### Typography
- **Primary Font**: Inter (system font stack fallback)
- **Monospace Font**: JetBrains Mono for calculations
- **Responsive Scaling**: Fluid typography across all screen sizes

## 🔒 Privacy & Security

### Privacy Commitment
- **No Data Collection**: No personal information or usage analytics
- **Local Processing**: All calculations happen in your browser
- **No Third Parties**: No external services or tracking scripts
- **Open Source**: Transparent code you can review

### Security Features
- **Safe Evaluation**: No use of `eval()` or similar dangerous functions
- **Input Validation**: All inputs validated before processing
- **HTTPS Ready**: Secure when served over HTTPS
- **Content Security**: No external resources that could be compromised

## 🌐 Browser Support

### Supported Browsers
- **Chrome** 60+
- **Firefox** 55+
- **Safari** 12+
- **Edge** 79+
- **Opera** 47+

### Features Used
- **ES6+**: Modern JavaScript features
- **CSS Grid**: Layout system
- **CSS Variables**: Dynamic theming
- **LocalStorage**: Data persistence
- **Fetch API**: Component loading

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

### Mobile Optimizations
- Touch-friendly button sizes
- Optimized spacing and layout
- Landscape orientation support
- Reduced motion support

## 🛠️ Development

### Local Development
1. Clone the repository
2. Serve the files with a local web server (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```
3. Open `http://localhost:8000` in your browser

### Code Style
- **Modular Architecture**: Separate concerns into focused modules
- **No Global Variables**: Use classes and modules to avoid pollution
- **Error Handling**: Comprehensive error handling throughout
- **Performance**: Optimized DOM updates and minimal re-renders

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly across browsers
5. Submit a pull request

## 📋 Features Checklist

### ✅ Completed Features
- [x] Core arithmetic operations
- [x] Decimal and percentage support
- [x] Expression building and validation
- [x] Keyboard input support
- [x] Calculation history
- [x] Dark/light theme system
- [x] Responsive design
- [x] Touch optimization
- [x] Accessibility features
- [x] Error prevention
- [x] Local storage persistence
- [x] Component-based architecture
- [x] Modern UI with animations
- [x] Privacy-focused design
- [x] Cross-browser compatibility

### 🚧 Future Enhancements
- [ ] Scientific calculator mode
- [ ] Unit conversions
- [ ] Graphing capabilities
- [ ] Import/export history
- [ ] Custom themes
- [ ] PWA support
- [ ] Voice input
- [ ] Multi-language support

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Modern CSS techniques and best practices
- Vanilla JavaScript patterns and architecture
- Responsive design principles
- Accessibility guidelines and standards
- Privacy-focused development practices

---

**SmartCalc Pro** - Professional calculation, simplified. Built with ❤️ using vanilla web technologies.
