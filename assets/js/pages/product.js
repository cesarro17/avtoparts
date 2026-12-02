/* Карточка товара: галерея, характеристики, вкладки, покупка, аналоги */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
AP.pages.product = {
  mount(root) {
    const U = AP.ui, D = AP.data, C = AP.cfg, S = AP.store;
    const p = S.product(U.param('id'));
    if (!p) {
      root.innerHTML = '<div class="wrap section"><div class="empty">' + U.icon('box') +
        '<h2>Товар не выбран</h2><p class="muted">Откройте каталог и выберите нужную деталь.</p>' +
        '<a class="btn btn--primary" href="' + U.link('catalog') + '">В каталог</a></div>' +
        '<h2 style="margin-top:28px">Популярное на складе</h2>' + U.cards(D.products.filter(x => x.tag === 'hit').slice(0, 4)) + '</div>';
      U.reveal(root); return;
    }
    S.pushRecent(p.id);
    const c = U.cat(p.cat), car = U.car(p.car), sup = U.sup(p.sup);
    const days = sup ? sup.days : 3;
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const related = D.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const bundle = (D.bundles[p.id] || []).map(id => S.product(id)).filter(Boolean);
    const rating = (4.5 + (p.id % 5) / 10).toFixed(1), reviews = 12 + (p.id * 7) % 40;
    const specs = [
      ['Каталожный номер', p.art], ['Производитель', p.brand], ['Категория', c.name],
      ['Применимость', U.carName(car)], ['Фасовка', p.unit], ['Гарантия', '12 месяцев'],
      ['Поставщик', sup ? sup.name : 'Склад магазина'], ['Срок поставки', p.stock > 0 ? 'Сегодня' : days + '–' + (days + 2) + ' дня']
    ];

    root.innerHTML = '<div class="wrap">' +
      U.crumbs([['Каталог', U.link('catalog')], [c.name, U.link('catalog', { cat: p.cat })], [p.name, '']]) +
      '<div class="product">' +
      '<div><div class="gmain" id="gmain">' + U.art(p) + '</div>' +
      (p.img ? '' : '<div class="thumbs" id="thumbs">' + [0, 1, 2].map(i => '<button type="button" data-thumb="' + i + '" class="' + (i === 0 ? 'is-on' : '') + '" aria-label="Вид ' + (i + 1) + '">' + U.art(p) + '</button>').join('') + '</div>') +
      '<div class="note" style="margin-top:12px">' + U.icon('info') + '<div>' + (p.img ? 'Фото товара. Нужен другой ракурс — пришлём по запросу.' : 'Иллюстрация товара. Реальные фото и снимок снятой детали пришлём по запросу.') + '</div></div></div>' +

      '<div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
      (p.tag === 'hit' ? '<i class="pill pill--hit">Хит продаж</i>' : '') + (p.tag === 'new' ? '<i class="pill pill--new">Новинка</i>' : '') +
      (off ? '<i class="pill pill--sale">Выгода ' + off + '%</i>' : '') + '<i class="pill pill--muted">' + U.esc(c.name) + '</i></div>' +
      '<h1 style="margin-bottom:8px">' + U.esc(p.name) + ' ' + U.esc(p.brand) + '</h1>' +
      '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:14px">' +
      '<span class="mono muted">арт. <b>' + U.esc(p.art) + '</b></span>' +
      '<button class="btn btn--ghost btn--sm" data-copy="' + U.esc(p.art) + '">' + U.icon('copy') + 'Копировать</button>' +
      '<span class="rating">' + U.icon('star') + rating + ' · ' + reviews + ' ' + U.plural(reviews, ['отзыв', 'отзыва', 'отзывов']) + '</span></div>' +
      U.stock(p) +
      '<table class="kv" style="margin:16px 0">' + specs.map(s => '<tr><td>' + U.esc(s[0]) + '</td><td><b>' + U.esc(s[1]) + '</b></td></tr>').join('') + '</table>' +
      '<div class="tabs" role="tablist">' +
      '<button class="tab is-on" data-tab="desc" role="tab">Описание</button>' +
      '<button class="tab" data-tab="fit" role="tab">Применимость</button>' +
      '<button class="tab" data-tab="ship" role="tab">Доставка и оплата</button></div>' +
      '<div data-panel="desc"><p>' + U.esc(p.desc) + '</p><p class="muted small">Перед установкой сверьте каталожный номер с деталью, снятой с автомобиля. Пришлите VIN — проверим применимость бесплатно.</p></div>' +
      '<div data-panel="fit" class="hide"><p>Подтверждённая применимость: <b>' + U.esc(U.carName(car)) + '</b>.</p>' +
      '<p class="muted small">Возможна установка на другие модификации — уточняйте по VIN у менеджера.</p>' +
      '<a class="btn btn--ghost btn--sm" href="' + U.link('catalog', { car: p.car }) + '">Все запчасти для этого авто</a></div>' +
      '<div data-panel="ship" class="hide"><ul>' +
      '<li>Самовывоз: ' + U.esc(C.addressFull) + ' — сегодня, бесплатно.</li>' +
      '<li>Курьер по ' + U.esc(C.region) + ': ' + U.money(C.delivery.courier) + ', бесплатно от ' + U.money(C.delivery.freeFrom) + '.</li>' +
      '<li>ТК по России: от ' + U.money(C.delivery.tk) + ', 2–7 дней.</li>' +
      '<li>Оплата: наличные, карта при получении, счёт для юрлиц.</li></ul>' +
      '<a class="btn btn--ghost btn--sm" href="' + U.link('delivery') + '">Все условия</a></div></div>' +

      '<aside class="buybox"><div class="small muted">Цена за ' + U.esc(p.unit) + '</div>' +
      '<div class="price">' + U.money(p.price) + (p.old ? '<s>' + U.money(p.old) + '</s>' : '') + '</div>' +
      U.stock(p) +
      '<div style="display:flex;gap:10px;align-items:center;margin:16px 0">' +
      '<div class="stepper"><button type="button" data-step="-1" aria-label="Меньше">−</button>' +
      '<input id="pqty" type="number" min="1" max="99" value="1" aria-label="Количество">' +
      '<button type="button" data-step="1" aria-label="Больше">+</button></div>' +
      '<button class="btn btn--primary" style="flex:1" data-add="' + p.id + '" data-qty-src="#pqty">' + U.icon('cart') + 'В корзину</button></div>' +
      '<button class="btn btn--dark btn--block" data-buy="' + p.id + '">Купить сейчас</button>' +
      '<button class="btn btn--ghost btn--block' + (S.isFav(p.id) ? ' is-fav' : '') + '" style="margin-top:8px" data-fav="' + p.id + '">' + U.icon('heart') + 'В избранное</button>' +
      '<hr class="hr"><div class="small muted">Отгрузка: <b>' + (p.stock > 0 ? 'сегодня до 18:00' : days + '–' + (days + 2) + ' дня') + '</b><br>' +
      'Поставщик: ' + U.esc(sup ? sup.name : 'склад') + '</div>' +
      '<div class="note" style="margin-top:12px">' + U.icon('shield') + '<div>Гарантия 12 месяцев и возврат в течение 14 дней.</div></div>' +
      '<a class="btn btn--ghost btn--block btn--sm" style="margin-top:12px" href="tel:' + U.tel(C.phone) + '">' + U.icon('phone') + U.esc(C.phone) + '</a></aside></div>' +

      (bundle.length ? '<section class="section"><h2>С этим товаром берут</h2>' + U.cards(bundle) + '</section>' : '') +
      (related.length ? '<section class="section"><h2>Аналоги в категории «' + U.esc(c.name) + '»</h2>' + U.cards(related) + '</section>' : '') +
      '</div>' +
      '<div class="buybar"><div><div class="tiny" style="color:#9fb3c7">' + U.esc(p.brand) + '</div><div class="price">' + U.money(p.price) + '</div></div>' +
      '<button class="btn btn--primary" data-add="' + p.id + '" data-qty-src="#pqty">' + U.icon('cart') + 'В корзину</button></div>';

    root.addEventListener('click', e => {
      const step = e.target.closest('[data-step]');
      if (step) {
        const i = root.querySelector('#pqty');
        i.value = Math.max(1, Math.min(99, (Number(i.value) || 1) + Number(step.dataset.step)));
        return;
      }
      const tab = e.target.closest('[data-tab]');
      if (tab) {
        root.querySelectorAll('[data-tab]').forEach(t => t.classList.toggle('is-on', t === tab));
        root.querySelectorAll('[data-panel]').forEach(pn => pn.classList.toggle('hide', pn.dataset.panel !== tab.dataset.tab));
        return;
      }
      const th = e.target.closest('[data-thumb]');
      if (th) {
        root.querySelectorAll('[data-thumb]').forEach(t => t.classList.toggle('is-on', t === th));
        const el = root.querySelector('#gmain .art-svg, #gmain .art-photo');
        if (!el) return;
        const i = Number(th.dataset.thumb);
        el.classList.toggle('is-zoom', i === 1);
        el.classList.toggle('is-mono', i === 2);
        return;
      }
      const buy = e.target.closest('[data-buy]');
      if (buy) { S.add(buy.dataset.buy, root.querySelector('#pqty').value); U.go('checkout'); }
    });
    root.querySelector('#pqty').addEventListener('change', e => {
      e.target.value = Math.max(1, Math.min(99, Number(e.target.value) || 1));
    });
    U.reveal(root);
  }
};