/**
 * SmartCalc Pro - History Manager
 * Manages calculation history and localStorage persistence
 */

class HistoryManager {
  constructor() {
    this.history = [];
    this.maxEntries = 20;
    this.storageKey = 'smartcalc-history';
    this.historyPanel = null;
    this.historyList = null;
    this.isVisible = true;
  }

  init() {
    this.loadHistory();
    this.bindUIEvents();
  }

  bindUIEvents() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.historyPanel = document.getElementById('history-panel');
        this.historyList = document.getElementById('history-list');
        this.renderHistory();
      });
    } else {
      this.historyPanel = document.getElementById('history-panel');
      this.historyList = document.getElementById('history-list');
      this.renderHistory();
    }
  }

  add(expression, result) {
    // Don't add empty expressions
    if (!expression || !result) {
      return;
    }

    // Don't add if expression is the same as result (simple number entry)
    if (expression === result) {
      return;
    }

    const historyEntry = {
      id: Date.now(),
      expression: expression,
      result: result,
      timestamp: new Date().toISOString()
    };

    // Add to beginning of array
    this.history.unshift(historyEntry);

    // Limit to max entries
    if (this.history.length > this.maxEntries) {
      this.history = this.history.slice(0, this.maxEntries);
    }

    // Save to localStorage
    this.saveHistory();
    
    // Update UI
    this.renderHistory();
  }

  loadHistory() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Validate and clean up the data
        this.history = parsed.filter(entry => 
          entry && 
          entry.expression && 
          entry.result && 
          entry.id
        );
      }
    } catch (error) {
      console.error('Failed to load history:', error);
      this.history = [];
    }
  }

  saveHistory() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.history));
    } catch (error) {
      console.error('Failed to save history:', error);
    }
  }

  clear() {
    this.history = [];
    this.saveHistory();
    this.renderHistory();
    
    // Show confirmation
    if (window.SmartCalcApp) {
      window.SmartCalcApp.showNotification('History cleared', 'info');
    }
  }

  renderHistory() {
    if (!this.historyList) {
      return;
    }

    if (this.history.length === 0) {
      this.historyList.innerHTML = '<div class="history-empty">No calculations yet</div>';
      return;
    }

    const historyHTML = this.history.map(entry => `
      <div class="history-item" data-id="${entry.id}">
        <div class="history-expression">${this.formatExpression(entry.expression)}</div>
        <div class="history-result">= ${entry.result}</div>
      </div>
    `).join('');

    this.historyList.innerHTML = historyHTML;

    // Bind click events to history items
    this.historyList.querySelectorAll('.history-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.getAttribute('data-id'));
        this.loadFromHistory(id);
      });
    });
  }

  loadFromHistory(id) {
    const entry = this.history.find(item => item.id === id);
    if (!entry) {
      return;
    }

    // Load into calculator
    const calculator = window.SmartCalcApp?.getCalculator();
    if (calculator) {
      calculator.setExpression(entry.expression);
      calculator.setResult(entry.result);
      calculator.shouldResetExpression = true;
    }

    // Visual feedback
    const item = this.historyList.querySelector(`[data-id="${id}"]`);
    if (item) {
      item.style.background = 'var(--accent-primary)';
      item.style.color = 'var(--text-inverse)';
      
      setTimeout(() => {
        item.style.background = '';
        item.style.color = '';
      }, 300);
    }
  }

  formatExpression(expression) {
    // Convert operators back to display format
    return expression
      .replace(/\*/g, '×')
      .replace(/\//g, '÷');
  }

  togglePanel() {
    if (!this.historyPanel) {
      return;
    }

    this.isVisible = !this.isVisible;
    
    if (this.isVisible) {
      this.historyPanel.style.display = 'flex';
      this.historyPanel.style.animation = 'fadeIn 0.3s ease-in';
    } else {
      this.historyPanel.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => {
        if (!this.isVisible) {
          this.historyPanel.style.display = 'none';
        }
      }, 300);
    }
  }

  exportHistory() {
    const dataStr = JSON.stringify(this.history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `smartcalc-history-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  }

  importHistory(data) {
    try {
      const imported = typeof data === 'string' ? JSON.parse(data) : data;
      
      // Validate imported data
      if (!Array.isArray(imported)) {
        throw new Error('Invalid history format');
      }

      // Merge with existing history
      const validEntries = imported.filter(entry => 
        entry && 
        entry.expression && 
        entry.result && 
        entry.id
      );

      this.history = [...validEntries, ...this.history];
      
      // Remove duplicates and limit entries
      const uniqueEntries = [];
      const seen = new Set();
      
      for (const entry of this.history) {
        const key = `${entry.expression}=${entry.result}`;
        if (!seen.has(key)) {
          seen.add(key);
          uniqueEntries.push(entry);
        }
      }
      
      this.history = uniqueEntries.slice(0, this.maxEntries);
      this.saveHistory();
      this.renderHistory();
      
      return true;
    } catch (error) {
      console.error('Failed to import history:', error);
      return false;
    }
  }

  getStats() {
    const totalCalculations = this.history.length;
    const today = new Date().toDateString();
    const todayCalculations = this.history.filter(entry => 
      new Date(entry.timestamp).toDateString() === today
    ).length;

    return {
      total: totalCalculations,
      today: todayCalculations,
      averagePerDay: totalCalculations > 0 ? 
        Math.round(totalCalculations / Math.max(1, this.getDaysSinceFirstCalculation())) : 0
    };
  }

  getDaysSinceFirstCalculation() {
    if (this.history.length === 0) {
      return 1;
    }
    
    const firstCalculation = new Date(this.history[this.history.length - 1].timestamp);
    const today = new Date();
    const diffTime = Math.abs(today - firstCalculation);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Public getters
  getHistory() {
    return [...this.history];
  }

  getHistoryCount() {
    return this.history.length;
  }

  isPanelVisible() {
    return this.isVisible;
  }
}
