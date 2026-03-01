/**
 * SmartCalc Pro - Keyboard Input Manager
 * Handles keyboard input for calculator operations
 */

class KeyboardManager {
  constructor() {
    this.calculator = null;
    this.isEnabled = true;
    this.keyMap = {
      // Numbers
      '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
      '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
      
      // Numpad numbers
      'Numpad0': '0', 'Numpad1': '1', 'Numpad2': '2', 'Numpad3': '3',
      'Numpad4': '4', 'Numpad5': '5', 'Numpad6': '6', 'Numpad7': '7',
      'Numpad8': '8', 'Numpad9': '9',
      
      // Operators
      '+': '+', '-': '-', '*': '*', '/': '/',
      'NumpadAdd': '+', 'NumpadSubtract': '-', 
      'NumpadMultiply': '*', 'NumpadDivide': '/',
      
      // Special keys
      'Enter': '=', 'NumpadEnter': '=',
      'Escape': 'ac', 'Backspace': 'del', 'Delete': 'del',
      '.': '.', 'NumpadDecimal': '.',
      '%': '%',
      
      // Alternative operators
      'x': '*', 'X': '*',
      'equal': '=', '=': '=',
      'space': '='
    };
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    document.addEventListener('keyup', (e) => this.handleKeyUp(e));
  }

  handleKeyDown(event) {
    // Ignore if keyboard input is disabled
    if (!this.isEnabled) {
      return;
    }

    // Ignore if focus is in input fields
    const activeElement = document.activeElement;
    if (activeElement && (
      activeElement.tagName === 'INPUT' || 
      activeElement.tagName === 'TEXTAREA' ||
      activeElement.contentEditable === 'true'
    )) {
      return;
    }

    const key = this.normalizeKey(event);
    const mappedValue = this.keyMap[key];

    if (mappedValue) {
      event.preventDefault();
      event.stopPropagation();
      
      // Get calculator instance
      if (!this.calculator) {
        this.calculator = window.SmartCalcApp?.getCalculator();
      }
      
      if (this.calculator) {
        this.calculator.handleInput(mappedValue);
        this.highlightButton(mappedValue);
      }
    }
  }

  handleKeyUp(event) {
    // Remove button highlights when key is released
    const key = this.normalizeKey(event);
    const mappedValue = this.keyMap[key];
    
    if (mappedValue) {
      this.unhighlightButton(mappedValue);
    }
  }

  normalizeKey(event) {
    let key = event.key || event.code || '';
    
    // Handle special cases
    switch (key) {
      case ' ':
        key = 'space';
        break;
      case 'Enter':
        key = event.code === 'NumpadEnter' ? 'NumpadEnter' : 'Enter';
        break;
      case 'Delete':
        key = 'Delete';
        break;
      case 'Backspace':
        key = 'Backspace';
        break;
      case 'Escape':
        key = 'Escape';
        break;
      default:
        // For numpad keys, use the code
        if (event.code && event.code.startsWith('Numpad')) {
          key = event.code;
        }
        break;
    }
    
    return key;
  }

  highlightButton(value) {
    // Find and highlight the corresponding button
    const button = document.querySelector(`[data-value="${value}"]`);
    if (button) {
      button.classList.add('active');
    }
  }

  unhighlightButton(value) {
    // Remove highlight from the corresponding button
    const button = document.querySelector(`[data-value="${value}"]`);
    if (button) {
      button.classList.remove('active');
    }
  }

  enable() {
    this.isEnabled = true;
  }

  disable() {
    this.isEnabled = false;
  }

  toggle() {
    this.isEnabled = !this.isEnabled;
  }

  // Add keyboard shortcut help
  getKeyboardShortcuts() {
    return {
      'Numbers': '0-9 (including numpad)',
      'Operators': '+, -, *, /, %',
      'Decimal': '. (period)',
      'Calculate': 'Enter or Space',
      'Clear': 'Escape',
      'Delete': 'Backspace or Delete',
      'Multiply': 'x or X'
    };
  }

  // Check if a key is valid for calculator input
  isValidKey(key) {
    return this.keyMap.hasOwnProperty(key);
  }

  // Get the mapped value for a key
  getMappedValue(key) {
    return this.keyMap[key] || null;
  }
}
