// ===== STATE =====
let current  = '';
let expression = '';
let justCalc = false;

// ===== ELEMEN =====
const resultEl = document.getElementById('result');
const exprEl   = document.getElementById('expr');

// ===== UPDATE DISPLAY =====
function updateDisplay(val) {
  resultEl.textContent = val;
  const len = String(val).length;
  resultEl.className = 'result' +
    (len > 14 ? ' xsmall' : len > 9 ? ' small' : '');
}

// ===== INPUT ANGKA =====
function inputNum(n) {
  if (justCalc) {
    current = '';
    expression = '';
    justCalc = false;
  }
  current += n;
  updateDisplay(current || '0');
}

// ===== INPUT TITIK DESIMAL =====
function inputDot() {
  if (justCalc) {
    current = '0';
    expression = '';
    justCalc = false;
  }
  if (current.includes('.')) return;
  current = (current || '0') + '.';
  updateDisplay(current);
}

// ===== INPUT OPERATOR =====
function inputOp(op) {
  justCalc = false;

  if (current === '' && expression === '') {
    current = '0';
  }

  if (current !== '') {
    expression += current + ' ' + op + ' ';
    current = '';
    exprEl.textContent = expression;
    updateDisplay('0');
  } else if (expression !== '') {
    // ganti operator terakhir
    expression = expression.trimEnd().slice(0, -1) + op + ' ';
    exprEl.textContent = expression;
  }
}

// ===== HITUNG =====
function calculate() {
  if (expression === '' && current === '') return;

  const full = expression + (current || '0');
  exprEl.textContent = full + ' =';

  try {
    const safe = full
      .replace(/÷/g, '/')
      .replace(/×/g, '*')
      .replace(/−/g, '-')
      .replace(/(\d)\s*%/g, '($1/100)');

    const res = Function('"use strict"; return (' + safe + ')')();

    if (!isFinite(res)) {
      updateDisplay('Error');
      current = '';
      expression = '';
      return;
    }

    const rounded = parseFloat(res.toFixed(10));
    updateDisplay(rounded);
    current = String(rounded);
    expression = '';
    justCalc = true;

  } catch {
    updateDisplay('Error');
    current = '';
    expression = '';
  }
}

// ===== CLEAR SEMUA =====
function clearAll() {
  current = '';
  expression = '';
  justCalc = false;
  updateDisplay('0');
  exprEl.textContent = '';
}

// ===== HAPUS SATU KARAKTER =====
function deleteLast() {
  if (justCalc) {
    clearAll();
    return;
  }
  current = current.slice(0, -1);
  updateDisplay(current || '0');
}

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    inputNum(e.key);
  } else if (e.key === '.') {
    inputDot();
  } else if (e.key === '+') {
    inputOp('+');
  } else if (e.key === '-') {
    inputOp('−');
  } else if (e.key === '*') {
    inputOp('×');
  } else if (e.key === '/') {
    e.preventDefault();
    inputOp('÷');
  } else if (e.key === '%') {
    inputOp('%');
  } else if (e.key === 'Enter' || e.key === '=') {
    calculate();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'Escape') {
    clearAll();
  }
});