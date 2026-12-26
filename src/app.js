import { calculateSplit, formatIDR } from './calculator.js';

const form = document.getElementById('split-form');
const subtotalInput = document.getElementById('subtotal');
const peopleInput = document.getElementById('people');
const taxInput = document.getElementById('tax');
const tipInput = document.getElementById('tip');
const resetBtn = document.getElementById('reset-btn');

const errorBox = document.getElementById('error-message');
const resultCard = document.getElementById('result-card');
const perPersonEl = document.getElementById('per-person');
const resSubtotalEl = document.getElementById('res-subtotal');
const resTaxEl = document.getElementById('res-tax');
const resTipEl = document.getElementById('res-tip');
const resTotalEl = document.getElementById('res-total');

const DEFAULT_VALUES = {
  subtotal: '150000',
  people: '3',
  tax: '10',
  tip: '5',
};

function renderCalculation() {
  const subtotal = Number(subtotalInput.value);
  const people = Number(peopleInput.value);
  const taxPercent = taxInput.value === '' ? 0 : Number(taxInput.value);
  const tipPercent = tipInput.value === '' ? 0 : Number(tipInput.value);

  try {
    const result = calculateSplit({ subtotal, people, taxPercent, tipPercent });
    errorBox.hidden = true;
    errorBox.textContent = '';
    resultCard.hidden = false;

    perPersonEl.textContent = formatIDR(result.perPerson);
    resSubtotalEl.textContent = formatIDR(result.subtotal);
    resTaxEl.textContent = formatIDR(result.taxAmount);
    resTipEl.textContent = formatIDR(result.tipAmount);
    resTotalEl.textContent = formatIDR(result.grandTotal);
  } catch (error) {
    resultCard.hidden = true;
    errorBox.hidden = false;
    errorBox.textContent = error.message;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  renderCalculation();
});

resetBtn.addEventListener('click', () => {
  subtotalInput.value = DEFAULT_VALUES.subtotal;
  peopleInput.value = DEFAULT_VALUES.people;
  taxInput.value = DEFAULT_VALUES.tax;
  tipInput.value = DEFAULT_VALUES.tip;
  renderCalculation();
});

renderCalculation();
