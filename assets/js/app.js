/* Точка входа: монтирует шапку/подвал, запускает модуль страницы, общие действия */
(function () {
  const U = AP.ui, S = AP.store;
  AP.pages = AP.pages || {};

  function globalEvents() {
    document.addEventListener('click', e => {
      const add = e.target.closest('[data-add]');
      if (add) {
        const src = add.getAttribute('data-qty-src');
        const input = src ? document.querySelector(src) : null;
        const p = S.add(add.dataset.add, input ? input.value : 1);
        if (!p) return;
        add.classList.add('is-added');
        setTimeout(() => add.classList.remove('is-added'), 420);
        U.toast(p.name + ' — в корзине', { label: 'Открыть', fn: () => U.go('cart') });
        return;
      }
      const fav = e.target.closest('[data-fav]');
      if (fav) {
        const on = S.toggleFav(fav.dataset.fav);
        U.toast(on ? 'Добавлено в избранное' : 'Удалено из избранного', { tone: on ? 'ok' : 'warn' });
        return;
      }
      const copy = e.target.closest('[data-copy]');
      if (copy) {
        const text = copy.dataset.copy;
        const done = () => U.toast('Скопировано: ' + text);
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => U.toast(text, { tone: 'info' }));
        else {
          const ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (err) { U.toast(text, { tone: 'info' }); }
          ta.remove();
        }
      }
    });
    S.on(() => { U.updateBadges(); U.syncFav(); });
  }

  function boot() {
    U.mountChrome();
    const page = document.body.dataset.page || 'home';
    const root = document.getElementById('page');
    const mod = AP.pages[page];
    if (mod && typeof mod.mount === 'function') mod.mount(root, page);
    else root.innerHTML = '<div class="wrap section"><div class="empty"><h2>Страница не найдена</h2><a class="btn btn--primary" href="' + U.link('home') + '">На главную</a></div></div>';
    U.reveal();
    globalEvents();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();