/* Главная: герой, категории, подбор по авто, витрины, этапы, бренды */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
AP.pages.home = {
  mount(root) {
    const U = AP.ui, C = AP.cfg, D = AP.data, S = AP.store;
    const brands = Array.from(new Set(D.products.map(p => p.brand))).sort();
    const disc = '<svg class="disc" viewBox="0 0 200 200" aria-hidden="true">' +
      '<defs><radialGradient id="dg" cx="38%" cy="30%"><stop offset="0" stop-color="#9fb4c9"/><stop offset="1" stop-color="#33475c"/></radialGradient></defs>' +
      '<circle cx="100" cy="100" r="94" fill="url(#dg)" stroke="#0b1017" stroke-width="3"/>' +
      '<circle cx="100" cy="100" r="72" fill="none" stroke="#0b1017" stroke-width="2" opacity=".45"/>' +
      '<circle cx="100" cy="100" r="44" fill="#16212d" stroke="#0b1017" stroke-width="3"/>' +
      '<circle cx="100" cy="100" r="15" fill="#0b1017"/>' +
      Array.from({ length: 5 }, (_, i) => {
        const a = i * 72 * Math.PI / 180, x = 100 + Math.cos(a) * 30, y = 100 + Math.sin(a) * 30;
        return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6" fill="#0b1017"/>';
      }).join('') +
      Array.from({ length: 24 }, (_, i) => {
        const a = i * 15 * Math.PI / 180;
        const x1 = 100 + Math.cos(a) * 52, y1 = 100 + Math.sin(a) * 52;
        const x2 = 100 + Math.cos(a) * 88, y2 = 100 + Math.sin(a) * 88;
        return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#0b1017" stroke-width="4" opacity=".55" stroke-linecap="round"/>';
      }).join('') + '</svg>';

    const shelf = key => {
      if (key === 'stock') return D.products.filter(p => p.stock > 0).slice(0, 8);
      if (key === 'sale') return D.products.filter(p => p.old).concat(D.products.filter(p => p.tag === 'new')).slice(0, 8);
      return D.products.filter(p => p.tag === 'hit').slice(0, 8);
    };

    root.innerHTML =
      '<section class="hero"><div class="hero-bg"><span class="orb o1"></span><span class="orb o2"></span><span class="grid"></span></div>' +
      '<div class="wrap hero-in"><div class="hero-copy">' +
      '<span class="eyebrow"><i class="dot"></i>' + U.esc(C.region) + ' · склад на ' + U.esc(C.address) + '</span>' +
      '<h1>Запчасти, которые <em>подходят</em><br>с первого раза</h1>' +
      '<p class="lead">Проверяем применимость по VIN и каталожным номерам. Отгрузка со склада в день заказа, честные сроки по позициям под заказ.</p>' +
      U.searchBlock('hero') +
      '<ul class="hero-facts"><li><b>30 000+</b><span>позиций в каталоге</span></li>' +
      '<li><b>1 день</b><span>средний срок поставки</span></li>' +
      '<li><b>12 мес</b><span>гарантия на детали</span></li></ul></div>' +
      '<aside class="hero-vis">' + disc +
      '<span class="spec-chip c1">' + U.icon('disc') + 'Ø 280 мм · вент.</span>' +
      '<span class="spec-chip c2">' + U.icon('shield') + 'ECE R90</span>' +
      '<span class="spec-chip c3">' + U.icon('box') + 'склад 42 шт</span></aside></div></section>' +

      '<section class="section"><div class="wrap"><span class="eyebrow"><i class="dot"></i>Каталог</span>' +
      '<h2 style="margin-top:10px">Категории товаров</h2>' +
      '<div class="rail">' + D.categories.map(c => '<a class="tile" data-reveal href="' + U.link('catalog', { cat: c.id }) + '">' +
        U.icon(c.icon) + '<b>' + U.esc(c.name) + '</b><span>' + D.products.filter(p => p.cat === c.id).length + ' позиций</span></a>').join('') + '</div></div></section>' +

      '<section class="section" id="picker"><div class="wrap"><div class="panel" data-reveal>' +
      '<span class="eyebrow"><i class="dot"></i>Шаг 1</span><h2 style="margin-top:10px">Подбор по автомобилю</h2>' +
      '<p class="muted">Выберите модификацию — покажем только совместимые детали из каталога.</p>' +
      U.carPicker() + '</div></div></section>' +

      '<section class="section"><div class="wrap">' +
      '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:16px">' +
      '<h2 style="margin:0">Витрина склада</h2>' +
      '<div style="display:flex;gap:8px;margin-left:auto" id="shelf-tabs">' +
      '<button class="chip is-on" data-shelf="hit">Хиты продаж</button>' +
      '<button class="chip" data-shelf="stock">Со склада сегодня</button>' +
      '<button class="chip" data-shelf="sale">Выгодно</button></div></div>' +
      '<div id="shelf">' + U.cards(shelf('hit')) + '</div></div></section>' +

      '<section class="section"><div class="wrap steps">' +
      '<div class="steps-sticky" data-reveal><span class="eyebrow"><i class="dot"></i>Как мы работаем</span>' +
      '<h2 style="margin-top:10px">От заявки до детали<br>на вашем столе</h2>' +
      '<p class="muted">Каждый заказ проходит проверку применимости — это исключает возвраты «не подошло».</p>' +
      '<a class="btn btn--dark" href="' + U.link('contacts') + '">' + U.icon('vin') + 'Прислать VIN</a></div>' +
      '<div>' + [['01', 'Заявка', 'Находите деталь по артикулу или присылаете VIN менеджеру — подберём оригинал и аналоги.'],
        ['02', 'Подтверждение', 'Проверяем наличие, срок поставки и применимость по каталогу производителя.'],
        ['03', 'Оплата', 'Наличные, карта при получении или счёт для автосервисов и юрлиц.'],
        ['04', 'Получение', 'Самовывоз через 30 минут, курьер по городу в день заказа или ТК по России.']]
        .map(s => '<div class="step" data-reveal><b>' + s[0] + '</b><div><h3>' + s[1] + '</h3><p class="muted" style="margin:0">' + s[2] + '</p></div></div>').join('') +
      '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="adv">' +
      [['truck', 'Доставка сегодня', 'Курьер по Волгограду при заказе до 16:00, бесплатно от ' + U.money(C.delivery.freeFrom) + '.'],
       ['shield', 'Гарантия 12 месяцев', 'Возврат надлежащего товара — 14 дней, брак — по акту рекламации.'],
       ['vin', 'Точный подбор', 'Сверяем номер детали и модификацию автомобиля до отгрузки.'],
       ['box', 'Склад в городе', 'Ходовые позиции ТО и тормозной группы всегда в наличии.']]
        .map(a => '<div class="panel" data-reveal>' + U.icon(a[0]) + '<h3 style="margin-top:10px">' + a[1] + '</h3><p class="muted small" style="margin:0">' + a[2] + '</p></div>').join('') +
      '</div></div></section>' +

      '<div class="marquee"><div class="marquee-track">' +
      brands.concat(brands).map(b => '<a class="brandchip" href="' + U.link('catalog', { brands: b }) + '">' + U.esc(b) + '</a>').join('') +
      '</div></div>' +

      (S.state.recent.length ? '<section class="section"><div class="wrap"><h2>Вы смотрели</h2>' +
        U.cards(S.state.recent.map(id => S.product(id)).filter(Boolean).slice(0, 4)) + '</div></section>' : '') +

      '<section class="section"><div class="wrap"><div class="cta" data-reveal>' +
      '<div><span class="eyebrow"><i class="dot"></i>Не нашли деталь?</span>' +
      '<h2 style="margin:10px 0 6px">Пришлите VIN — найдём за 15 минут</h2>' +
      '<p>Проверим по оригинальному каталогу, предложим аналоги и рассчитаем срок поставки.</p></div>' +
      '<a class="btn btn--primary btn--lg" href="' + U.link('contacts') + '">' + U.icon('phone') + 'Связаться с менеджером</a>' +
      '</div></div></section>';

    U.initCarPicker(root);
    const tabs = root.querySelector('#shelf-tabs'), box = root.querySelector('#shelf');
    tabs.addEventListener('click', e => {
      const b = e.target.closest('[data-shelf]'); if (!b) return;
      tabs.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-on', c === b));
      box.innerHTML = U.cards(shelf(b.dataset.shelf));
      U.reveal(box); U.syncFav();
    });
    U.reveal(root);
  }
};