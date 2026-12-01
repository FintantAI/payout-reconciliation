function reconcile({sales, refunds, fees, holds, releases, actual}) {
  const expected = sales - refunds - fees - holds + releases;
  return {expected, difference: actual - expected};
}
if (typeof document !== 'undefined') {
  const form = document.getElementById('worksheet');
  const output = document.getElementById('result');
  const currency = cents => (cents / 100).toLocaleString('en-US', {style: 'currency', currency: 'USD'});
  function update() {
    if (!form.checkValidity()) {
      output.textContent = 'Use positive amounts or zero, with up to two decimal places.';
      return;
    }
    if (!form.elements.sales.value || !form.elements.actual.value) {
      output.textContent = 'Enter gross payments and the bank deposit to begin.';
      return;
    }
    const cents = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, Math.round(Number(value) * 100)]));
    const {expected, difference} = reconcile(cents);
    const message = difference === 0 ? 'The amounts match.' : 'The bank deposit is ' + currency(Math.abs(difference)) + (difference > 0 ? ' higher.' : ' lower.');
    output.textContent = 'Expected payout: ' + currency(expected) + '. ' + message;
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', event => event.preventDefault());
} else if (typeof module !== 'undefined') {
  module.exports = reconcile;
}
