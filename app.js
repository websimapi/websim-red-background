const toggleBtn = document.getElementById('toggleContrast');
const flashBtn = document.getElementById('flash');

toggleBtn?.addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
  toggleBtn.textContent = document.body.classList.contains('high-contrast') ? 'Normal Contrast' : 'Toggle Contrast';
});

flashBtn?.addEventListener('click', () => {
  document.body.classList.add('flash');
  // remove class after animation completes
  setTimeout(() => document.body.classList.remove('flash'), 600);
});

// Accessibility: allow keyboard toggle (Enter/Space on focused button)
[toggleBtn, flashBtn].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });
});