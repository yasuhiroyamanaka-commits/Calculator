const previousDisplay = document.getElementById('previous');
const currentDisplay = document.getElementById('current');

let expression = '';

function updateDisplay() {
  currentDisplay.textContent = expression || '0';
}

function appendDigit(digit) {
  if (digit === '.' && expression.slice(-1) === '.') return;

  if (digit === '.' && expression === '') {
    expression = '0.';
  } else {
    expression += digit;
  }

  updateDisplay();
}

function appendOperator(operator) {
  if (!expression) return;
  const lastChar = expression.slice(-1);
  if ('+-*/%'.includes(lastChar)) {
    expression = expression.slice(0, -1) + operator;
  } else {
    expression += operator;
  }

  updateDisplay();
}

function clearAll() {
  expression = '';
  previousDisplay.textContent = '';
  updateDisplay();
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function evaluateExpression() {
  if (!expression) return;
  const lastChar = expression.slice(-1);
  if ('+-*/%'.includes(lastChar)) {
    expression = expression.slice(0, -1);
  }

  try {
    // Replace percentage and power operator for JS evaluation
    const safeExpr = expression.replace(/%/g, '/100').replace(/\^/g, '**');
    const result = Function(`"use strict"; return (${safeExpr})`)();

    if (!isFinite(result)) {
      currentDisplay.textContent = 'Error';
      expression = '';
      return;
    }

    previousDisplay.textContent = expression + ' =';
    expression = String(result);
    updateDisplay();
  } catch (e) {
    currentDisplay.textContent = 'Error';
    expression = '';
  }
}

function handleButton(event) {
  const button = event.target.closest('button');
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === 'digit') appendDigit(value);
  else if (action === 'operator') appendOperator(value);
  else if (action === 'clear') clearAll();
  else if (action === 'backspace') backspace();
  else if (action === 'equals') evaluateExpression();
}

function handleKey(event) {
  const key = event.key;

  if (/[0-9]/.test(key)) appendDigit(key);
  else if (key === '.') appendDigit('.');
  else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%' || key === '^') appendOperator(key);
  else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    evaluateExpression();
  } else if (key === 'Backspace') backspace();
  else if (key === 'Escape') clearAll();
}

document.querySelector('.buttons').addEventListener('click', handleButton);
document.addEventListener('keydown', handleKey);
