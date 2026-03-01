/**
 * SmartCalc Pro - Calculator Engine
 * Core calculation logic and UI management
 */

class Calculator {
  constructor() {
    this.expression = '';
    this.result = '0';
    this.previousResult = null;
    this.isCalculating = false;
    this.lastOperator = null;
    this.shouldResetExpression = false;
    
    // DOM elements
    this.expressionDisplay = null;
    this.resultDisplay = null;
    this.buttons = null;
  }

  init() {
    // Wait for UI to be loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.bindUIEvents());
    } else {
      this.bindUIEvents();
    }
  }

  bindUIEvents() {
    this.expressionDisplay = document.getElementById('expression-display');
    this.resultDisplay = document.getElementById('result-display');
    this.buttons = document.querySelectorAll('.calculator-btn');

    if (!this.expressionDisplay || !this.resultDisplay) {
      console.warn('Calculator display elements not found');
      return;
    }

    // Bind button events
    this.buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        const value = e.target.getAttribute('data-value');
        if (value) {
          this.handleInput(value);
          this.animateButton(e.target);
        }
      });
    });

    // Initialize display
    this.updateDisplay();
  }

  handleInput(value) {
    // Remove error state if present
    this.resultDisplay.classList.remove('error');

    switch (value) {
      case 'ac':
        this.clearAll();
        break;
      case 'del':
        this.delete();
        break;
      case '=':
        this.calculate();
        break;
      case '+':
      case '-':
      case '*':
      case '/':
      case '%':
        this.handleOperator(value);
        break;
      case '.':
        this.handleDecimal();
        break;
      default:
        // Handle numbers
        if (/^\d$/.test(value)) {
          this.handleNumber(value);
        }
    }

    this.updateDisplay();
  }

  handleNumber(number) {
    if (this.shouldResetExpression) {
      this.expression = '';
      this.shouldResetExpression = false;
    }

    // Prevent leading zeros (except for single zero)
    if (this.expression === '0' && number !== '0') {
      this.expression = number;
    } else if (this.expression !== '0') {
      this.expression += number;
    }
  }

  handleOperator(operator) {
    if (this.shouldResetExpression) {
      this.expression = this.result;
      this.shouldResetExpression = false;
    }

    // Don't allow operator at the start
    if (this.expression === '') {
      return;
    }

    // Don't allow consecutive operators
    const lastChar = this.expression[this.expression.length - 1];
    if (this.isOperator(lastChar)) {
      // Replace the last operator
      this.expression = this.expression.slice(0, -1) + operator;
    } else {
      this.expression += operator;
    }

    this.lastOperator = operator;
  }

  handleDecimal() {
    if (this.shouldResetExpression) {
      this.expression = '0';
      this.shouldResetExpression = false;
    }

    // Find the last number to check if it already has a decimal
    const parts = this.expression.split(/[\+\-\*\/\%]/);
    const lastNumber = parts[parts.length - 1];

    if (!lastNumber.includes('.')) {
      if (lastNumber === '' || this.isOperator(this.expression[this.expression.length - 1])) {
        this.expression += '0.';
      } else {
        this.expression += '.';
      }
    }
  }

  calculate() {
    if (this.expression === '') {
      return;
    }

    // Don't calculate if expression ends with operator
    if (this.isOperator(this.expression[this.expression.length - 1])) {
      return;
    }

    try {
      this.isCalculating = true;
      this.resultDisplay.classList.add('calculating');

      const evaluatedResult = this.evaluateExpression(this.expression);
      
      // Format result
      this.result = this.formatResult(evaluatedResult);
      this.previousResult = this.result;
      
      // Add to history
      if (window.addToHistory) {
        window.addToHistory(this.expression, this.result);
      }

      this.shouldResetExpression = true;

    } catch (error) {
      this.result = 'Error';
      this.resultDisplay.classList.add('error');
      console.error('Calculation error:', error);
    } finally {
      this.isCalculating = false;
      this.resultDisplay.classList.remove('calculating');
    }
  }

  evaluateExpression(expression) {
    // Safe expression evaluation without using eval()
    
    // Replace display operators with JavaScript operators
    let jsExpression = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');

    // Validate expression
    if (!this.isValidExpression(jsExpression)) {
      throw new Error('Invalid expression');
    }

    // Parse and evaluate safely
    try {
      // Use Function constructor for safer evaluation
      const result = new Function('return ' + jsExpression)();
      
      // Check for invalid results
      if (!isFinite(result)) {
        throw new Error('Invalid result');
      }

      return result;
    } catch (error) {
      throw new Error('Calculation failed');
    }
  }

  isValidExpression(expression) {
    // Check for invalid characters
    if (!/^[\d\.\+\-\*\/\%\s]+$/.test(expression)) {
      return false;
    }

    // Check for division by zero patterns
    if (/\/\s*0(?!\d)/.test(expression)) {
      return false;
    }

    // Check for consecutive operators
    if (/[\+\-\*\/\%]{2,}/.test(expression.replace(/\s/g, ''))) {
      return false;
    }

    return true;
  }

  formatResult(result) {
    // Handle very large numbers
    if (Math.abs(result) > 1e10) {
      return result.toExponential(6);
    }

    // Handle very small numbers
    if (Math.abs(result) < 1e-10 && result !== 0) {
      return result.toExponential(6);
    }

    // Convert to string and remove trailing zeros
    let resultStr = result.toString();
    
    // If it's a decimal number, remove trailing zeros
    if (resultStr.includes('.')) {
      resultStr = parseFloat(resultStr).toString();
    }

    // Limit precision for very long decimals
    if (resultStr.includes('.') && resultStr.split('.')[1].length > 10) {
      resultStr = result.toFixed(10).replace(/\.?0+$/, '');
    }

    return resultStr;
  }

  clearAll() {
    this.expression = '';
    this.result = '0';
    this.previousResult = null;
    this.lastOperator = null;
    this.shouldResetExpression = false;
    this.resultDisplay.classList.remove('error');
  }

  delete() {
    if (this.expression.length > 0) {
      this.expression = this.expression.slice(0, -1);
    }
  }

  isOperator(char) {
    return ['+', '-', '*', '/', '%'].includes(char);
  }

  updateDisplay() {
    if (this.expressionDisplay) {
      this.expressionDisplay.textContent = this.expression || '';
    }
    
    if (this.resultDisplay) {
      this.resultDisplay.textContent = this.result;
    }
  }

  animateButton(button) {
    button.classList.add('active');
    setTimeout(() => {
      button.classList.remove('active');
    }, 150);
  }

  // Public methods for external access
  getExpression() {
    return this.expression;
  }

  getResult() {
    return this.result;
  }

  setExpression(expression) {
    this.expression = expression;
    this.updateDisplay();
  }

  setResult(result) {
    this.result = result;
    this.updateDisplay();
  }
}
