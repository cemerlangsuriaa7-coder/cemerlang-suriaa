/**
 * Cemerlang Suriaa — Skrip JavaScript Ringkas
 * Mengendalikan menu hamburger telefon dan skrol lancar.
 */

document.addEventListener('DOMContentLoaded', function () {
  const butangMenu = document.getElementById('butangMenu');
  const menuTelefon = document.getElementById('menuTelefon');
  const ikonBuka = document.getElementById('ikonBuka');
  const ikonTutup = document.getElementById('ikonTutup');

  function tutupMenuTelefon() {
    if (!menuTelefon || !ikonBuka || !ikonTutup || !butangMenu) return;
    menuTelefon.classList.add('is-hidden');
    ikonBuka.classList.remove('is-hidden');
    ikonTutup.classList.add('is-hidden');
    butangMenu.setAttribute('aria-expanded', 'false');
  }

  if (butangMenu && menuTelefon && ikonBuka && ikonTutup) {
    butangMenu.addEventListener('click', function () {
      const sedangDibuka = !menuTelefon.classList.contains('is-hidden');
      if (sedangDibuka) {
        tutupMenuTelefon();
      } else {
        menuTelefon.classList.remove('is-hidden');
        ikonBuka.classList.add('is-hidden');
        ikonTutup.classList.remove('is-hidden');
        butangMenu.setAttribute('aria-expanded', 'true');
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (pautan) {
    pautan.addEventListener('click', function (e) {
      const sasaranId = pautan.getAttribute('href');
      if (!sasaranId || sasaranId === '#') return;

      const sasaranEl = document.querySelector(sasaranId);
      if (sasaranEl) {
        e.preventDefault();
        sasaranEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        tutupMenuTelefon();
      }
    });
  });
});
