const button = document.getElementById('helloBtn');
const output = document.getElementById('output');

button?.addEventListener('click', () => {
  output.textContent = 'Hello! Your project is running.';
});
