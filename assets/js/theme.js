/**
 * SmartCalc Pro - Theme Manager
 * Handles theme switching and persistence
 */

class ThemeManager {
  constructor() {
    this.currentTheme = 'dark';
    this.storageKey = 'smartcalc-theme';
    this.themeToggle = null;
    this.themeIcon = null;
    this.systemPreference = null;
  }

  init() {
    this.loadTheme();
    this.detectSystemPreference();
    this.bindUIEvents();
    this.applyTheme();
  }

  bindUIEvents() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.themeToggle = document.querySelector('.theme-toggle');
        this.themeIcon = document.getElementById('theme-icon');
        this.updateIcon();
      });
    } else {
      this.themeToggle = document.querySelector('.theme-toggle');
      this.themeIcon = document.getElementById('theme-icon');
      this.updateIcon();
    }

    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', (e) => {
        this.systemPreference = e.matches ? 'dark' : 'light';
        
        // Only apply system theme if user hasn't explicitly set one
        if (!localStorage.getItem(this.storageKey)) {
          this.currentTheme = this.systemPreference;
          this.applyTheme();
          this.updateIcon();
        }
      });
    }
  }

  detectSystemPreference() {
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.systemPreference = mediaQuery.matches ? 'dark' : 'light';
    }
  }

  loadTheme() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      this.currentTheme = stored;
    } else {
      // Use system preference as default
      this.currentTheme = this.systemPreference || 'dark';
    }
  }

  saveTheme() {
    localStorage.setItem(this.storageKey, this.currentTheme);
  }

  toggle() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme();
    this.saveTheme();
    this.updateIcon();
    this.animateToggle();
  }

  applyTheme() {
    // Set theme attribute on root element
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    
    // Update meta theme-color for mobile browsers
    this.updateMetaThemeColor();
    
    // Update calculator display colors if needed
    this.updateCalculatorTheme();
    
    // Emit custom event for other components
    this.emitThemeChange();
  }

  updateMetaThemeColor() {
    let themeColor;
    if (this.currentTheme === 'dark') {
      themeColor = '#0f0f23';
    } else {
      themeColor = '#ffffff';
    }

    // Update or create meta theme-color tag
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }
    metaThemeColor.content = themeColor;
  }

  updateCalculatorTheme() {
    // Update any calculator-specific theme elements
    const calculator = document.querySelector('.calculator');
    if (calculator) {
      calculator.setAttribute('data-theme', this.currentTheme);
    }
  }

  updateIcon() {
    if (!this.themeIcon) {
      return;
    }

    if (this.currentTheme === 'dark') {
      // Show sun icon for light mode toggle
      this.themeIcon.innerHTML = `
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      `;
    } else {
      // Show moon icon for dark mode toggle
      this.themeIcon.innerHTML = `
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      `;
    }
  }

  animateToggle() {
    if (!this.themeToggle) {
      return;
    }

    this.themeToggle.style.transform = 'rotate(360deg)';
    
    setTimeout(() => {
      this.themeToggle.style.transform = '';
    }, 300);
  }

  emitThemeChange() {
    const event = new CustomEvent('themechange', {
      detail: {
        theme: this.currentTheme,
        isDark: this.currentTheme === 'dark'
      }
    });
    document.dispatchEvent(event);
  }

  setTheme(theme) {
    if (theme === 'dark' || theme === 'light') {
      this.currentTheme = theme;
      this.applyTheme();
      this.saveTheme();
      this.updateIcon();
    }
  }

  resetToSystem() {
    localStorage.removeItem(this.storageKey);
    this.currentTheme = this.systemPreference || 'dark';
    this.applyTheme();
    this.updateIcon();
  }

  // Getters
  getCurrentTheme() {
    return this.currentTheme;
  }

  isDarkMode() {
    return this.currentTheme === 'dark';
  }

  isLightMode() {
    return this.currentTheme === 'light';
  }

  getSystemPreference() {
    return this.systemPreference;
  }

  // Theme utilities
  getCSSVariable(variableName) {
    return getComputedStyle(document.documentElement)
      .getPropertyValue(variableName)
      .trim();
  }

  setCSSVariable(variableName, value) {
    document.documentElement.style.setProperty(variableName, value);
  }

  // Generate theme preview
  generateThemePreview() {
    const colors = {
      bg: this.getCSSVariable('--bg-primary'),
      surface: this.getCSSVariable('--surface-primary'),
      text: this.getCSSVariable('--text-primary'),
      accent: this.getCSSVariable('--accent-primary')
    };

    return {
      name: this.currentTheme,
      colors: colors,
      isDark: this.isDarkMode()
    };
  }

  // Export theme settings
  exportTheme() {
    return {
      currentTheme: this.currentTheme,
      systemPreference: this.systemPreference,
      customCSS: {
        variables: this.getAllCSSVariables()
      }
    };
  }

  getAllCSSVariables() {
    const styles = getComputedStyle(document.documentElement);
    const variables = {};
    
    // Get all CSS custom properties
    for (let i = 0; i < styles.length; i++) {
      const property = styles[i];
      if (property.startsWith('--')) {
        variables[property] = styles.getPropertyValue(property).trim();
      }
    }
    
    return variables;
  }
}
