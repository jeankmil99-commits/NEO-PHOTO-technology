// Scroll suave para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Efecto de parpadeo suave en botones holográficos al hacer hover (accesible)
document.querySelectorAll('.btn.holo').forEach(btn => {
  btn.addEventListener('mouseenter', () => btn.style.filter = 'drop-shadow(0 0 6px rgba(0,240,255,0.6))');
  btn.addEventListener('mouseleave', () => btn.style.filter = 'none');
});