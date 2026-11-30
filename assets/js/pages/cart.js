/* Корзина: количество, удаление с отменой, промокод, расчёт доставки */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
AP.pages.cart = {
  mount(root) {
    const U = AP.ui, S = AP.store, C = AP.cfg, D = AP.data;

    function render() {
      const cart = S.state.cart;
      if (!cart.length) {
        root.innerHTML = '<div class="wrap section"><h1>Корзина</h1>' +
          '<div class="empty">' + U.icon('cart') + '<h3>Пока пусто</h3>' +
          '<p class="muted">Добавьте детали из каталога — рассчитаем доставку и соберём заказ.</p>' +
          '<a class="btn btn--primary" href="' + U.link('catalog') + '">Перейти в каталог</a></div>' +
          '<h2 style="margin-top:30px">Часто заказывают</h2>' + U.cards(D.products.filter(p => p.tag === 'hit').slice(0, 4)) + '</div>';
        U.reveal(root); return;
      }
      const t = S.totals('courier');
      const pct = Math.min(100, Math.round((t.sub - t.disc) / C.delivery.freeFrom * 100));
      const rows = cart.map(i => {
        const p = S.product(i.id);
        return '<div class="cart-row"><a href="' + U.link('product', { id: p.id }) + '">' + U.art(p) + '</a>' +
          '<div><a href="' + U.link('product', { id: p.id }) + '" style="color:var(--text);font-weight:700">' + U.esc(p.name) + '</a>' +
          '<div class="small muted mono">' + U.esc(p.brand) + ' · ' + U.esc(p.art) + '</div>' + U.stock(p) + '</div>' +
          '<div class="stepper"><button type="button" data-minus="' + p.id + '" aria-label="Меньше">−</button>' +
          '<input type="number" min="1" max="99" value="' + i.qty + '" data-qty="' + p.id + '" aria-label="Количество">' +
          '<button type="button" data-plus="' + p.id + '" aria-label="Больше">+</button></div>' +
          '<div class="price linesum">' + U.money(p.price * i.qty) + '</div>' +
          '<button class="btn btn--ghost btn--icon" data-del="' + p.id + '" aria-label="Удалить">' + U.icon('trash') + '</button></div>';
      }).join('');
      const ids = cart.map(i => i.id);
      const cross = [];
      ids.forEach(id => (D.bundles[id] || []).forEach(b => { if (ids.indexOf(b) < 0 && cross.indexOf(b) < 0) cross.push(b); }));
      const crossList = (cross.length ? cross : D.products.filter(p => p.tag === 'hit').map(p => p.id).filter(id => ids.indexOf(id) < 0))
        .slice(0, 4).map(id => S.product(id)).filter(Boolean);

      root.innerHTML = '<div class="wrap section">' + U.crumbs([['Корзина', '']]) +
        '<div class="steps-mini"><b>1. Корзина</b> → 2. Оформление → 3. Подтверждение</div>' +
        '<h1>Корзина <span class="muted" style="font-size:18px;font-weight:600">' + S.count() + ' ' + U.plural(S.count(), ['товар', 'товара', 'товаров']) + '</span></h1>' +
        '<div class="cartlayout"><div>' + rows +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">' +
        '<a class="btn btn--ghost" href="' + U.link('catalog') + '">← Продолжить покупки</a>' +
        '<button class="btn btn--ghost" data-clear>' + U.icon('trash') + 'Очистить корзину</button></div>' +
        (crossList.length ? '<section class="section"><h2>Дополните заказ</h2>' + U.cards(crossList) + '</section>' : '') +
        '</div><aside class="panel summary"><h3>Итого</h3>' +
        '<div class="sumrow"><span>Товары (' + S.count() + ')</span><b>' + U.money(t.sub) + '</b></div>' +
        (t.disc ? '<div class="sumrow"><span>Скидка ' + U.esc(S.state.promo.code) + '</span><b style="color:var(--acid)">−' + U.money(t.disc) + '</b></div>' : '') +
        '<div class="sumrow"><span>Доставка курьером</span><b>' + (t.ship ? U.money(t.ship) : 'бесплатно') + '</b></div>' +
        '<div class="sumrow total"><span>К оплате</span><span>' + U.money(t.total) + '</span></div>' +
        '<div style="margin:14px 0"><div class="progress"><i style="width:' + pct + '%"></i></div>' +
        '<div class="small muted" style="margin-top:7px">' + (t.left ? 'До бесплатной доставки: <b>' + U.money(t.left) + '</b>' : 'Бесплатная доставка по городу подключена') + '</div></div>' +
        '<form data-promo><label class="field"><span>Промокод</span>' +
        '<div class="frow"><input class="input" name="promo" placeholder="AUTO10" value="' + U.esc(S.state.promo ? S.state.promo.code : '') + '">' +
        '<button class="btn btn--dark" type="submit">ОК</button></div></label>' +
        '<div class="tiny faint">Действующие: AUTO10 · ПЕРВЫЙ · СТО15</div></form>' +
        '<a class="btn btn--primary btn--lg btn--block" style="margin-top:14px" href="' + U.link('checkout') + '">Оформить заказ ' + U.icon('arrow') + '</a>' +
        '<div class="note" style="margin-top:14px">' + U.icon('shield') + '<div>Проверим применимость перед отгрузкой. Возврат — 14 дней.</div></div>' +
        '</aside></div></div>';
      U.reveal(root);
    }

    root.addEventListener('click', e => {
      const minus = e.target.closest('[data-minus]');
      if (minus) { const l = S.state.cart.find(i => i.id === Number(minus.dataset.minus)); if (l) S.setQty(l.id, l.qty - 1); return; }
      const plus = e.target.closest('[data-plus]');
      if (plus) { const l = S.state.cart.find(i => i.id === Number(plus.dataset.plus)); if (l) S.setQty(l.id, l.qty + 1); return; }
      const del = e.target.closest('[data-del]');
      if (del) {
        const p = S.product(del.dataset.del);
        const entry = S.remove(del.dataset.del);
        U.toast('Удалено: ' + (p ? p.name : 'товар'), { tone: 'warn', label: 'Вернуть', ms: 6000, fn: () => S.restore(entry) });
        return;
      }
      if (e.target.closest('[data-clear]')) {
        const backup = S.clear();
        U.toast('Корзина очищена', { tone: 'warn', label: 'Вернуть', ms: 6000, fn: () => S.restoreCart(backup) });
      }
    });
    root.addEventListener('change', e => {
      if (e.target.dataset.qty) S.setQty(e.target.dataset.qty, e.target.value);
    });
    root.addEventListener('submit', e => {
      if (!e.target.matches('[data-promo]')) return;
      e.preventDefault();
      const res = S.applyPromo(e.target.querySelector('input').value);
      U.toast(res.message, { tone: res.ok ? 'ok' : 'warn' });
    });
    S.on(render);
    render();
  }
};