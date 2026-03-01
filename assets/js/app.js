/**
 * SmartCalc Pro - Main Application Controller
 * Handles application initialization and component loading
 */

class SmartCalcApp {
  constructor() {
    this.calculator = null;
    this.keyboard = null;
    this.history = null;
    this.theme = null;
    this.isInitialized = false;
  }

  async init() {
    try {
      // Wait for DOM to be ready
      if (document.readyState === 'loading') {
        await new Promise(resolve => {
          document.addEventListener('DOMContentLoaded', resolve);
        });
      }

      // Initialize theme first
      this.theme = new ThemeManager();
      this.theme.init();

      // Initialize calculator core
      this.calculator = new Calculator();
      this.calculator.init();

      // Initialize history manager
      this.history = new HistoryManager();
      this.history.init();

      // Initialize keyboard support
      this.keyboard = new KeyboardManager();
      this.keyboard.init();

      // Bind global functions
      this.bindGlobalFunctions();

      this.isInitialized = true;
      console.log('SmartCalc Pro initialized successfully');

    } catch (error) {
      console.error('Failed to initialize SmartCalc Pro:', error);
      this.showError('Application failed to initialize');
    }
  }

  bindGlobalFunctions() {
    // Make functions globally accessible for inline event handlers
    window.toggleTheme = () => this.theme.toggle();
    window.toggleHistory = () => this.history.togglePanel();
    window.clearHistory = () => this.history.clear();
    window.showComingSoon = () => this.showComingSoon();
    window.addToHistory = (expression, result) => this.history.add(expression, result);
  }

  showComingSoon() {
    this.showNotification('Scientific mode coming soon!', 'info');
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type} fade-in`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: type === 'info' ? 'var(--accent-primary)' : '#ef4444',
      color: 'var(--text-inverse)',
      padding: 'var(--space-3) var(--space-4)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      zIndex: 'var(--z-toast)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-weight-medium)',
      maxWidth: '300px',
      wordBreak: 'break-word'
    });

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  showError(message) {
    this.showNotification(message, 'error');
  }

  // Getters for accessing modules
  getCalculator() {
    return this.calculator;
  }

  getHistory() {
    return this.history;
  }

  getTheme() {
    return this.theme;
  }

  getKeyboard() {
    return this.keyboard;
  }
}

// Initialize app when script loads
const app = new SmartCalcApp();

// Auto-initialize if DOM is already ready, otherwise wait
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}

// Export for global access
window.SmartCalcApp = app;
