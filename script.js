const form = document.getElementById('accessible-form');
const output = document.getElementById('output');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  output.textContent = 'Form sent successfully with accessible labels and focus support.';
});
