/**
 * Menghitung rincian patungan tagihan secara rata.
 * @param {object} params
 * @param {number} params.subtotal Total tagihan awal (Rp).
 * @param {number} params.people Jumlah orang yang ikut patungan.
 * @param {number} [params.taxPercent=0] Persentase pajak (%).
 * @param {number} [params.tipPercent=0] Persentase tip (%).
 * @returns {{ subtotal: number, taxAmount: number, tipAmount: number, grandTotal: number, perPerson: number, people: number }}
 */
export function calculateSplit({ subtotal, people, taxPercent = 0, tipPercent = 0 }) {
  if (!Number.isFinite(subtotal) || subtotal < 0) {
    throw new Error('Total tagihan harus berupa angka 0 atau lebih.');
  }
  if (!Number.isInteger(people) || people < 1) {
    throw new Error('Jumlah orang harus bilangan bulat minimal 1.');
  }
  if (!Number.isFinite(taxPercent) || taxPercent < 0) {
    throw new Error('Persentase pajak harus berupa angka 0 atau lebih.');
  }
  if (!Number.isFinite(tipPercent) || tipPercent < 0) {
    throw new Error('Persentase tip harus berupa angka 0 atau lebih.');
  }

  const taxAmount = subtotal * (taxPercent / 100);
  const tipAmount = subtotal * (tipPercent / 100);
  const grandTotal = subtotal + taxAmount + tipAmount;
  const perPerson = grandTotal / people;

  return {
    subtotal: Math.round(subtotal),
    taxAmount: Math.round(taxAmount),
    tipAmount: Math.round(tipAmount),
    grandTotal: Math.round(grandTotal),
    perPerson: Math.round(perPerson),
    people,
  };
}

/**
 * Memformat angka menjadi string Rupiah secara deterministik.
 * @param {number} amount
 * @returns {string}
 */
export function formatIDR(amount) {
  if (!Number.isFinite(amount)) {
    throw new Error('Nominal harus berupa angka yang valid.');
  }

  const rounded = Math.round(amount);
  const isNegative = rounded < 0;
  const digits = Math.abs(rounded).toString();
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return isNegative ? `-Rp ${formatted}` : `Rp ${formatted}`;
}
