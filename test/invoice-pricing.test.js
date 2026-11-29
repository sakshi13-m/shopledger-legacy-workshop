const test = require('node:test');
const assert = require('node:assert/strict');

const pricing = require('../lib/pricing');
const invoice = require('../lib/invoice');

test('invoice matches billed HSN GST breakdown and total', () => {
  const items = [{ id: 1, name: 'Rice', sku: 'RICE-1', hsn: '1006', price: 100, qty: 1 }];
  const billed = pricing.computeTotals(items, '');
  const printed = invoice.computeInvoiceFigures({ items, coupon: '' });

  assert.equal(printed.rows[0].gstPercent, 5);
  assert.deepEqual(
    { tax: printed.tax, cgst: printed.cgst, sgst: printed.sgst, total: printed.total },
    { tax: billed.tax, cgst: billed.cgst, sgst: billed.sgst, total: billed.total }
  );
});

test('invoice matches checkout discount, GST, and total for a capped percentage coupon', () => {
  const items = [{ id: 1, name: 'Rice', sku: 'RICE-1', hsn: '1006', price: 2240, qty: 1 }];
  const order = { items, coupon: 'SAVE10' };
  const billed = pricing.computeTotals(items, order.coupon);
  const printed = invoice.computeInvoiceFigures(order);

  assert.equal(billed.discount, 150);
  assert.deepEqual(
    { discount: printed.discount, tax: printed.tax, cgst: printed.cgst, sgst: printed.sgst, total: printed.total },
    { discount: billed.discount, tax: billed.tax, cgst: billed.cgst, sgst: billed.sgst, total: billed.total }
  );
});

test('invoice renders a reconciliation warning when the stored order total differs', () => {
  const items = [{ id: 1, name: 'Rice', sku: 'RICE-1', hsn: '1006', price: 100, qty: 1 }];
  const billed = pricing.computeTotals(items, '');
  const html = invoice.render({
    id: 42,
    date: '01/01/2022',
    status: 'completed',
    customer: 'Walk-in',
    paymentMode: 'cash',
    coupon: '',
    items,
    total: billed.total + 1
  });

  assert.match(html, /Invoice computed total/);
  assert.match(html, /Ledger recorded total/);
});

test('invoice omits the reconciliation warning when invoice and ledger totals match', () => {
  const items = [{ id: 1, name: 'Rice', sku: 'RICE-1', hsn: '1006', price: 100, qty: 1 }];
  const billed = pricing.computeTotals(items, '');
  const html = invoice.render({ id: 43, items, coupon: '', total: billed.total });

  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
