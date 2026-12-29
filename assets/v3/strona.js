(() => {
  'use strict';
  const strona = document.documentElement;
  strona.classList.add('js');

  // Okno Psiapsi: wybór obrony pokazuje jeden z dwóch tekstów z gry.
  const guziki = document.querySelector('.proba-guziki');
  if (guziki) {
    const odpowiedzi = document.querySelectorAll('.proba-odp > div');
    const pokaz = (wybor) => {
      guziki.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.odp === wybor)));
      odpowiedzi.forEach((o) => o.classList.toggle('widac', o.dataset.odp === wybor));
    };
    pokaz('budowle');
    guziki.hidden = false;
    guziki.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) pokaz(b.dataset.odp);
    });
  }

  // Ruch przy przewijaniu: raz, gdy widać 35% wysokości elementu z data-czujka. Płot na telefonie jest szerszy niż ekran, więc liczy się wysokość, nie powierzchnia.
  const czujki = document.querySelectorAll('[data-czujka]');
  const start = (el) => el.closest('[data-ruch]').classList.add('weszlo');
  if (!('IntersectionObserver' in window)) {
    czujki.forEach(start);
    return;
  }
  const obserwator = new IntersectionObserver((wpisy) => {
    for (const w of wpisy) {
      // Element wyższy niż okno nigdy nie pokaże 35% naraz, wtedy wystarczy pół okna.
      const polOkna = w.rootBounds && w.intersectionRect.height >= w.rootBounds.height / 2;
      if (w.intersectionRect.height / w.boundingClientRect.height >= 0.35 || polOkna) {
        start(w.target);
        obserwator.unobserve(w.target);
      }
    }
  }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
  czujki.forEach((el) => obserwator.observe(el));
})();
