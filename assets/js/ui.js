/* Общий UI: иконки, иллюстрации деталей, шапка, подвал, карточки, поиск, тосты */
window.AP = window.AP || {};
(function () {
  const C = AP.cfg, D = AP.data, S = () => AP.store;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => new Intl.NumberFormat('ru-RU').format(Math.round(Number(n) || 0)) + ' ₽';
  const num = n => new Intl.NumberFormat('ru-RU').format(Number(n) || 0);
  const plural = (n, f) => { const a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return f[2]; if (b > 1 && b < 5) return f[1]; if (b === 1) return f[0]; return f[2]; };
  const param = k => { try { return new URLSearchParams(location.search).get('ap_' + k) || ''; } catch (e) { return ''; } };
  const link = (page, params) => {
    const q = [];
    Object.keys(params || {}).forEach(k => { const v = params[k]; if (v !== '' && v != null && v !== 0 && v !== false) q.push('ap_' + k + '=' + encodeURIComponent(v)); });
    const base = C.pages[page] || page;
    return base + (q.length ? (base.indexOf('?') > -1 ? '&' : '?') + q.join('&') : '');
  };
  const go = (page, params) => { location.href = link(page, params); };
  const tel = s => String(s).replace(/[^0-9+]/g, '');
  const cat = id => D.categories.find(c => c.id === Number(id)) || D.categories[0];
  const car = id => D.cars.find(c => c.id === Number(id)) || null;
  const carName = c => c ? c.brand + ' ' + c.model + ' ' + c.year + ' ' + c.mod : '';
  const sup = id => D.suppliers.find(s => s.id === Number(id)) || null;
  const normArt = s => {
    const map = { 'А': 'A', 'В': 'B', 'С': 'C', 'Е': 'E', 'Н': 'H', 'К': 'K', 'М': 'M', 'О': 'O', 'Р': 'P', 'Т': 'T', 'У': 'Y', 'Х': 'X' };
    return String(s || '').toUpperCase().replace(/[АВСЕНКМОРТУХ]/g, c => map[c]).replace(/[^A-Z0-9]/g, '');
  };

  const ICONS = {
    piston: '<path d="M7 3h10v6H7z"/><path d="M9 9v4l3 3 3-3V9"/><circle cx="12" cy="19" r="2.4"/>',
    disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.5 1.5M16.5 16.5L18 18M18 6l-1.5 1.5M7.5 16.5L6 18"/>',
    coil: '<path d="M8 3h8M8 21h8"/><path d="M9 5l6 2-6 2 6 2-6 2 6 2-6 2"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
    filter: '<path d="M4 4h16l-6 7v8l-4 2v-10z"/><path d="M7 8h10"/>',
    gear: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    oil: '<path d="M12 3s6 6.5 6 10.5A6 6 0 016 13.5C6 9.5 12 3 12 3z"/><path d="M9.5 14a2.5 2.5 0 002.5 2.5"/>',
    cool: '<path d="M12 2v20M4 6l16 12M20 6L4 18"/><path d="M9 4l3 2 3-2M9 20l3-2 3 2"/>',
    car: '<path d="M3 13l2-5a3 3 0 013-2h8a3 3 0 013 2l2 5v5h-3M6 18H3v-5"/><circle cx="7.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/><path d="M9.5 18h5"/>',
    exhaust: '<path d="M3 10h9a4 4 0 010 8H8"/><rect x="12" y="7" width="8" height="6" rx="3"/><path d="M3 14h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
    cart: '<path d="M3 4h2l2.4 11h9.6l2-8H6"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.3A3.9 3.9 0 0112 8a3.9 3.9 0 017 2.7C19 15.6 12 20 12 20z"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0115 0"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a12 12 0 006 6L16 13l5 2v4a2 2 0 01-2.2 2A17 17 0 013 5.2 2 2 0 015 3z"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h8"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    vin: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10v4M9 10v4M12 10v4M15 10v4M18 10v4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    box: '<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  const icon = (name, cls) => '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.gear) + '</svg>';

  function art(p) {
    const c = cat(p.cat);
    return '<div class="art" data-cat="' + p.cat + '">' +
      '<svg class="art-svg" viewBox="0 0 200 150" aria-hidden="true">' +
      '<g class="art-cross"><path d="M100 8v16M100 126v16M8 75h16M176 75h16"/></g>' +
      '<g class="art-icon" transform="translate(100 75) scale(4.1) translate(-12 -12)">' + (ICONS[c.icon] || ICONS.gear) + '</g>' +
      '</svg><span class="art-brand">' + esc(p.brand) + '</span><span class="art-num mono">' + esc(p.art) + '</span></div>';
  }
  const stock = p => p.stock > 0
    ? '<div class="stock stock--in">' + icon('check') + 'В наличии · ' + p.stock + ' ' + esc(p.unit) + '</div>'
    : '<div class="stock stock--out">' + icon('clock') + 'Под заказ · 2–4 дня</div>';

  function card(p) {
    const fav = S().isFav(p.id), off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const href = link('product', { id: p.id });
    return '<article class="card" data-reveal>' +
      '<a class="card-media" href="' + href + '" tabindex="-1" aria-hidden="true">' + art(p) +
      '<span class="card-tags">' + (p.tag === 'hit' ? '<i class="pill pill--hit">Хит</i>' : '') +
      (p.tag === 'new' ? '<i class="pill pill--new">Новинка</i>' : '') +
      (off ? '<i class="pill pill--sale">−' + off + '%</i>' : '') + '</span></a>' +
      '<button class="fav' + (fav ? ' is-fav' : '') + '" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="В избранное">' + icon('heart') + '</button>' +
      '<div class="card-body"><div class="card-meta">' + esc(p.brand) + ' · ' + esc(p.unit) + '</div>' +
      '<a class="card-title" href="' + href + '">' + esc(p.name) + '</a>' +
      '<div class="card-art mono">арт. ' + esc(p.art) + '</div>' + stock(p) +
      '<div class="card-foot"><div class="price">' + money(p.price) + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '</div>' +
      '<button class="btn btn--primary btn--icon" data-add="' + p.id + '" aria-label="Добавить в корзину">' + icon('cart') + '</button></div></div></article>';
  }
  const cards = list => '<div class="grid-cards">' + list.map(card).join('') + '</div>';
  const crumbs = items => '<nav class="small muted" style="padding:16px 0 6px"><a href="' + link('home') + '">Главная</a>' +
    items.map(i => ' <span class="faint">/</span> ' + (i[1] ? '<a href="' + i[1] + '">' + esc(i[0]) + '</a>' : esc(i[0]))).join('') + '</nav>';

  const STATUS = {
    new: { label: 'Новый', tone: 'info' }, assembly: { label: 'В сборке', tone: 'warn' },
    ready: { label: 'Готов к выдаче', tone: 'ok' }, done: { label: 'Выдан', tone: 'muted' },
    cancelled: { label: 'Отменён', tone: 'danger' }
  };
  const DELIVERY = { pickup: 'Самовывоз', courier: 'Курьер по Волгограду', tk: 'Транспортная компания' };

  /* --- тосты --- */
  function toast(message, opt) {
    opt = opt || {};
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); document.body.appendChild(box); }
    const el = document.createElement('div');
    el.className = 'toast' + (opt.tone ? ' toast--' + opt.tone : '');
    el.innerHTML = icon(opt.tone === 'warn' ? 'info' : 'check') + '<span>' + esc(message) + '</span>';
    if (opt.label && opt.fn) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = opt.label;
      b.addEventListener('click', () => { opt.fn(); el.remove(); });
      el.appendChild(b);
    }
    box.appendChild(el);
    while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => { el.style.transition = 'opacity .3s, transform .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(10px)'; setTimeout(() => el.remove(), 320); }, opt.ms || 4200);
  }

  /* --- появление при скролле --- */
  let io = null;
  function reveal(scope) {
    const nodes = (scope || document).querySelectorAll('[data-reveal]:not(.in)');
    if (!('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('in')); return; }
    if (!io) io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
    nodes.forEach((n, i) => { n.style.setProperty('--d', i % 8); io.observe(n); });
  }

  /* --- поиск с подсказками --- */
  const PLACEHOLDER = {
    article: 'Артикул: W 914/2 или 0 986 479 176',
    vin: 'VIN, 17 символов: XTA219010K0564020',
    name: 'Название: колодки, фильтр, амортизатор'
  };
  function searchBlock(variant, mode) {
    mode = mode || 'article';
    return '<form class="search' + (variant === 'hero' ? ' search--hero' : '') + '" data-search data-mode="' + mode + '" autocomplete="off">' +
      '<div class="search-tabs" role="tablist">' +
      [['article', 'По артикулу'], ['vin', 'По VIN'], ['name', 'По названию']].map(t =>
        '<button type="button" role="tab" data-mode="' + t[0] + '" class="' + (t[0] === mode ? 'is-on' : '') + '">' + t[1] + '</button>').join('') +
      '</div><div class="search-row">' + icon('search') +
      '<input type="search" name="q" placeholder="' + PLACEHOLDER[mode] + '" aria-label="Поиск запчастей">' +
      '<button class="btn btn--primary btn--sm" type="submit">Найти</button></div>' +
      '<div class="suggest" role="listbox"></div></form>';
  }
  function matchProducts(q, mode, limit) {
    q = String(q || '').trim(); if (!q) return [];
    const nq = normArt(q), low = q.toLowerCase();
    return D.products.filter(p => {
      const text = (p.name + ' ' + p.brand + ' ' + p.art).toLowerCase();
      return mode === 'name' ? text.indexOf(low) > -1 : (nq && normArt(p.art).indexOf(nq) > -1) || text.indexOf(low) > -1;
    }).slice(0, limit || 6);
  }
  function initSearch(form) {
    const input = form.querySelector('input[name=q]');
    const box = form.querySelector('.suggest');
    let timer = null, cursor = -1;
    const close = () => { box.classList.remove('is-open'); box.innerHTML = ''; cursor = -1; };
    const draw = () => {
      const mode = form.dataset.mode, q = input.value.trim();
      if (mode === 'vin' || q.length < 2) { close(); return; }
      const found = matchProducts(q, mode);
      if (!found.length) { close(); return; }
      box.innerHTML = found.map(p => '<a class="sg-item" role="option" href="' + link('product', { id: p.id }) + '">' +
        art(p) + '<span><span class="sg-name">' + esc(p.name) + '</span><br><span class="sg-meta mono">' + esc(p.brand) + ' · ' + esc(p.art) + '</span></span>' +
        '<span class="sg-price">' + money(p.price) + '</span></a>').join('') +
        '<a class="sg-all" href="' + link('catalog', { q: q, mode: mode }) + '">Показать все результаты ' + icon('arrow') + '</a>';
      box.classList.add('is-open'); cursor = -1;
    };
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(draw, 130); });
    input.addEventListener('focus', () => { if (input.value.trim().length > 1) draw(); });
    form.querySelectorAll('.search-tabs button').forEach(b => b.addEventListener('click', () => {
      form.dataset.mode = b.dataset.mode;
      form.querySelectorAll('.search-tabs button').forEach(x => x.classList.toggle('is-on', x === b));
      input.placeholder = PLACEHOLDER[b.dataset.mode]; input.focus(); close();
    }));
    form.addEventListener('keydown', e => {
      const items = Array.from(box.querySelectorAll('.sg-item'));
      if (e.key === 'Escape') { close(); return; }
      if (!items.length || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
      e.preventDefault();
      cursor = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle('is-cursor', i === cursor));
      items[cursor].scrollIntoView({ block: 'nearest' });
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const mode = form.dataset.mode, q = input.value.trim();
      const items = Array.from(box.querySelectorAll('.sg-item'));
      if (cursor > -1 && items[cursor]) { location.href = items[cursor].href; return; }
      if (!q) { toast('Введите артикул, название или VIN', { tone: 'warn' }); input.focus(); return; }
      if (mode === 'vin') {
        if (q.replace(/\s/g, '').length !== 17) { toast('VIN должен содержать 17 символов', { tone: 'warn' }); input.focus(); return; }
        go('catalog', { vin: q.toUpperCase() }); return;
      }
      go('catalog', { q: q, mode: mode });
    });
    document.addEventListener('click', e => { if (!form.contains(e.target)) close(); });
  }

  /* --- подбор по автомобилю --- */
  function carPicker() {
    const makes = Array.from(new Set(D.cars.map(c => c.brand))).sort();
    return '<form class="frow" data-carpicker style="flex-wrap:wrap">' +
      '<label class="field" style="flex:1 1 170px;margin:0"><span>Марка</span><select class="select" data-sel="make"><option value="">Все марки</option>' +
      makes.map(m => '<option>' + esc(m) + '</option>').join('') + '</select></label>' +
      '<label class="field" style="flex:1 1 170px;margin:0"><span>Модель</span><select class="select" data-sel="model"><option value="">Сначала марка</option></select></label>' +
      '<label class="field" style="flex:1 1 230px;margin:0"><span>Модификация</span><select class="select" data-sel="car"><option value="">Любая</option></select></label>' +
      '<button class="btn btn--dark" type="submit" style="align-self:flex-end">' + icon('arrow') + 'Подобрать</button></form>';
  }
  function initCarPicker(scope) {
    const form = scope.querySelector('[data-carpicker]'); if (!form) return;
    const make = form.querySelector('[data-sel=make]'), model = form.querySelector('[data-sel=model]'), mod = form.querySelector('[data-sel=car]');
    const fillMod = () => {
      const list = D.cars.filter(c => c.brand === make.value && (!model.value || c.model === model.value));
      mod.innerHTML = '<option value="">Любая</option>' + list.map(c => '<option value="' + c.id + '">' + esc(c.year + ' ' + c.mod) + '</option>').join('');
    };
    make.addEventListener('change', () => {
      const models = Array.from(new Set(D.cars.filter(c => c.brand === make.value).map(c => c.model)));
      model.innerHTML = '<option value="">Все модели</option>' + models.map(m => '<option>' + esc(m) + '</option>').join('');
      fillMod();
    });
    model.addEventListener('change', fillMod);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (mod.value) { go('catalog', { car: mod.value }); return; }
      const first = D.cars.find(c => c.brand === make.value && (!model.value || c.model === model.value));
      if (first) go('catalog', { car: first.id });
      else toast('Выберите марку автомобиля', { tone: 'warn' });
    });
  }

  /* --- шапка / подвал --- */
  const NAV = [['catalog', 'Каталог'], ['delivery', 'Доставка и оплата'], ['orders', 'Мои заказы'], ['contacts', 'Контакты']];
  function headerHTML() {
    const page = document.body.dataset.page;
    const counts = id => D.products.filter(p => p.cat === id).length;
    return '<header class="hdr" id="hdr">' +
      '<div class="topbar"><div class="wrap on-dark">' +
      '<span>' + icon('pin') + '</span><span>' + esc(C.region) + '</span><span>' + esc(C.hours) + '</span>' +
      '<span class="sp"><a href="' + link('delivery') + '">Гарантия 12 мес</a><a href="' + link('contacts') + '">Опт для СТО</a><a href="tel:' + tel(C.phone) + '">' + esc(C.phone) + '</a></span>' +
      '</div></div>' +
      '<div class="wrap hdr-main">' +
      '<a class="logo" href="' + link('home') + '"><span class="logo-mark">AP</span><span class="logo-txt"><b>АВТО<i>ПАРТС</i></b><span>' + esc(C.region) + '</span></span></a>' +
      searchBlock('', page === 'catalog' ? (param('mode') || 'article') : 'article') +
      '<div class="hdr-actions">' +
      '<a class="iconbtn" href="' + link('orders') + '">' + icon('user') + 'Заказы</a>' +
      '<a class="iconbtn" href="' + link('catalog', { fav: 1 }) + '">' + icon('heart') + 'Избранное<span class="badge" data-fav-count>0</span></a>' +
      '<a class="iconbtn" href="' + link('cart') + '">' + icon('cart') + 'Корзина<span class="badge" data-cart-count>0</span></a>' +
      '</div><button class="burger" type="button" data-burger aria-label="Меню">' + icon('menu') + '</button></div>' +
      '<div class="hdr-nav"><div class="wrap on-dark">' +
      '<div class="catwrap"><button class="catbtn" type="button" data-catmenu>' + icon('menu') + 'Каталог товаров</button>' +
      '<div class="catmenu">' + D.categories.map(c => '<a href="' + link('catalog', { cat: c.id }) + '">' + icon(c.icon) + esc(c.name) + '<span class="cnt">' + counts(c.id) + '</span></a>').join('') + '</div></div>' +
      NAV.map(n => '<a class="navlink' + (page === n[0] ? ' is-active' : '') + '" href="' + link(n[0]) + '">' + n[1] + '</a>').join('') +
      '<a class="navlink" href="' + link('catalog', { stock: 1 }) + '">В наличии</a>' +
      '<a class="hdr-phone" href="tel:' + tel(C.phone) + '">' + esc(C.phone) + '</a>' +
      '</div></div></header>' +
      '<div class="mnav" id="mnav"><div class="mnav-back" data-mclose></div><div class="mnav-panel on-dark">' +
      '<div class="mnav-head"><b style="color:#fff">Меню</b><button class="btn btn--ghost btn--sm" type="button" data-mclose>' + icon('close') + '</button></div>' +
      NAV.map(n => '<a href="' + link(n[0]) + '">' + n[1] + '</a>').join('') +
      '<a href="' + link('cart') + '">Корзина</a><a href="' + link('catalog', { fav: 1 }) + '">Избранное</a><div class="mnav-title">Категории</div>' +
      D.categories.map(c => '<a href="' + link('catalog', { cat: c.id }) + '">' + esc(c.name) + '</a>').join('') +
      '<div class="mnav-title">Контакты</div><a href="tel:' + tel(C.phone) + '">' + esc(C.phone) + '</a>' +
      '<a href="https://wa.me/' + esc(C.whatsapp) + '">WhatsApp</a><a href="https://t.me/' + esc(C.telegram) + '">Telegram</a>' +
      '</div></div>';
  }
  function footerHTML() {
    return '<footer class="footer"><div class="wrap"><div class="f-cols">' +
      '<div><h4>' + esc(C.brand) + '</h4><p>' + esc(C.tagline) + '. Склад в ' + esc(C.region) + ', прямые поставки от дистрибьюторов с 2014 года.</p>' +
      '<div class="f-badges"><span>Гарантия 12 мес</span><span>Возврат 14 дней</span><span>Подбор по VIN</span></div></div>' +
      '<div><h4>Каталог</h4>' + D.categories.slice(0, 6).map(c => '<a href="' + link('catalog', { cat: c.id }) + '">' + esc(c.name) + '</a>').join('') + '</div>' +
      '<div><h4>Покупателю</h4><a href="' + link('catalog') + '">Все запчасти</a><a href="' + link('delivery') + '">Доставка и оплата</a>' +
      '<a href="' + link('orders') + '">Мои заказы</a><a href="' + link('contacts') + '">Подбор по VIN</a></div>' +
      '<div><h4>Контакты</h4><a href="tel:' + tel(C.phone) + '">' + esc(C.phone) + '</a><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>' +
      '<p style="margin-top:8px">' + esc(C.addressFull) + '<br>' + esc(C.hours) + '</p>' +
      '<div style="display:flex;gap:10px"><a href="https://wa.me/' + esc(C.whatsapp) + '">WhatsApp</a><a href="https://t.me/' + esc(C.telegram) + '">Telegram</a></div></div>' +
      '</div><div class="f-bottom"><span>© ' + new Date().getFullYear() + ' ' + esc(C.brand) + ' · ' + esc(C.legal) + ' · ИНН ' + esc(C.inn) + '</span>' +
      '<span>Цены не являются публичной офертой. Данные хранятся в вашем браузере.</span></div></div></footer>';
  }
  function updateBadges() {
    const c = S().count(), f = S().state.fav.length;
    document.querySelectorAll('[data-cart-count]').forEach(e => { e.textContent = c; e.style.display = c ? 'block' : 'none'; });
    document.querySelectorAll('[data-fav-count]').forEach(e => { e.textContent = f; e.style.display = f ? 'block' : 'none'; });
  }
  function syncFav() {
    document.querySelectorAll('[data-fav]').forEach(b => {
      const on = S().isFav(b.dataset.fav);
      b.classList.toggle('is-fav', on); b.setAttribute('aria-pressed', String(on));
    });
  }
  function mountChrome() {
    document.getElementById('chrome-top').innerHTML = headerHTML();
    document.getElementById('chrome-bottom').innerHTML = footerHTML();
    document.querySelectorAll('[data-search]').forEach(initSearch);
    const hdr = document.getElementById('hdr');
    const onScroll = () => hdr.classList.toggle('is-small', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const catbtn = document.querySelector('[data-catmenu]'), catmenu = document.querySelector('.catmenu');
    catbtn.addEventListener('click', e => { e.stopPropagation(); catmenu.classList.toggle('is-open'); });
    document.addEventListener('click', e => { if (!e.target.closest('.catwrap')) catmenu.classList.remove('is-open'); });
    const mnav = document.getElementById('mnav');
    document.querySelector('[data-burger]').addEventListener('click', () => { mnav.classList.add('is-open'); document.body.style.overflow = 'hidden'; });
    mnav.querySelectorAll('[data-mclose],a').forEach(el => el.addEventListener('click', () => { mnav.classList.remove('is-open'); document.body.style.overflow = ''; }));
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      catmenu.classList.remove('is-open'); mnav.classList.remove('is-open'); document.body.style.overflow = '';
    });
    updateBadges(); syncFav();
  }

  AP.ui = {
    esc, money, num, plural, param, link, go, tel, cat, car, carName, sup, normArt,
    icon, art, stock, card, cards, crumbs, toast, reveal, searchBlock, initSearch,
    carPicker, initCarPicker, mountChrome, updateBadges, syncFav, matchProducts, STATUS, DELIVERY
  };
})();