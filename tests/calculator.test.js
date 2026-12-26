import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSplit, formatIDR } from '../src/calculator.js';

test('pembagian rata tanpa pajak dan tip', () => {
  const result = calculateSplit({ subtotal: 120000, people: 4 });
  assert.deepEqual(result, {
    subtotal: 120000,
    taxAmount: 0,
    tipAmount: 0,
    grandTotal: 120000,
    perPerson: 30000,
    people: 4,
  });
});

test('perhitungan dengan pajak 10% dan tip 5%', () => {
  const result = calculateSplit({
    subtotal: 150000,
    people: 3,
    taxPercent: 10,
    tipPercent: 5,
  });
  assert.deepEqual(result, {
    subtotal: 150000,
    taxAmount: 15000,
    tipAmount: 7500,
    grandTotal: 172500,
    perPerson: 57500,
    people: 3,
  });
});

test('pembulatan saat hasil tidak habis dibagi', () => {
  const result = calculateSplit({ subtotal: 100000, people: 3 });
  assert.equal(result.grandTotal, 100000);
  assert.equal(result.perPerson, 33333);
});

test('melempar error pada input tidak valid', () => {
  assert.throws(() => calculateSplit({ subtotal: 100000, people: 0 }), /Jumlah orang/);
  assert.throws(() => calculateSplit({ subtotal: 100000, people: 1.5 }), /Jumlah orang/);
  assert.throws(() => calculateSplit({ subtotal: -1000, people: 2 }), /Total tagihan/);
  assert.throws(() => calculateSplit({ subtotal: 100000, people: 2, taxPercent: -5 }), /Persentase pajak/);
  assert.throws(() => calculateSplit({ subtotal: Number.NaN, people: 2 }), /Total tagihan/);
});

test('formatIDR memformat angka nol, ribuan, dan jutaan dengan benar', () => {
  assert.equal(formatIDR(0), 'Rp 0');
  assert.equal(formatIDR(57500), 'Rp 57.500');
  assert.equal(formatIDR(1250000), 'Rp 1.250.000');
});
