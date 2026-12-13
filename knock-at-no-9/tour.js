const choices = document.querySelectorAll('[data-scene]');
const previews = document.querySelectorAll('figure img');
for (const choice of choices) {
  choice.addEventListener('click', () => {
    for (const btn of choices) btn.setAttribute('aria-pressed', String(btn === choice));
    for (const img of previews) img.hidden = img.id !== choice.dataset.scene;
  });
}
