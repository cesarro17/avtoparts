/* Каталог: фильтры, поиск, VIN, сортировка, вид, пагинация */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
AP.pages.catalog = {
  mount(root) {
    const U = AP.ui, D = AP.data, S = AP.store, C = AP.cfg;
    const st = {
      q: U.param('q'), mode: U.param('mode') || 'article', vin: U.param('vin'),
      cat: Number(U.param('cat')) || 0, car: Number(U.param('car')) || 0,
      brands: (U.param('brands') || '').split(',').filter(Boolean),
      min: Number(U.param('min')) || 0, max: Number(U.param('max')) || 0,
      stock: U.param('stock') === '1', fav: U.param('fav') === '1',
      sort: U.param('sort') || 'pop', view: U.param('view') || 'grid', page: Number(U.param('page')) || 1
    };
    const brands = Array.from(new Set(D.products.map(p => p.brand))).sort();
    const WMI = { XTA: 'LADA', XTT: 'LADA', XTC: 'LADA', X9F: 'Ford', XWE: 'Hyundai', Z94: 'Volkswagen', Z9N: 'Hyundai', NLB: 'Hyundai', KNA: 'Kia', KME: 'Kia', JTD: 'Toyota', TMB: 'Skoda', WVW: 'Volkswagen', VF1: 'Renault' };
    const vinMake = v => WMI[String(v || '').toUpperCase().replace(/\s/g, '').slice(0, 3)] || '';

    function syncUrl() {
      const p = {};
      Object.keys(st).forEach(k => {
        const v = st[k];
        if (v === '' || v === 0 || v === false || v == null) return;
        if (k === 'brands') { if (v.length) p[k] = v.join(','); return; }
        if (k === 'sort' && v === 'pop') return;
        if (k === 'view' && v === 'grid') return;
        if (k === 'mode' && v === 'article') return;
        if (k === 'page' && v === 1) return;
        p[k] = v === true ? 1 : v;
      });
      try { history.replaceState(null, '', U.link('catalog', p)); } catch (e) {}
    }
    function filtered() {
      const mk = st.vin ? vinMake(st.vin) : '';
      const nq = U.normArt(st.q), low = st.q.trim().toLowerCase();
      let list = D.products.filter(p => {
        if (st.cat && p.cat !== st.cat) return false;
        if (st.car && p.car !== st.car) return false;
        if (st.brands.length && st.brands.indexOf(p.brand) < 0) return false;
        if (st.min && p.price < st.min) return false;
        if (st.max && p.price > st.max) return false;
        if (st.stock && p.stock <= 0) return false;
        if (st.fav && !S.isFav(p.id)) return false;
        if (mk) { const c = U.car(p.car); if (!c || c.brand !== mk) return false; }
        if (low) {
          const text = (p.name + ' ' + p.brand + ' ' + p.art).toLowerCase();
          const hit = st.mode === 'name' ? text.indexOf(low) > -1 : text.indexOf(low) > -1 || (nq && U.normArt(p.art).indexOf(nq) > -1);
          if (!hit) return false;
        }
        return true;
      });
      const s = st.sort;
      list.sort((a, b) => {
        if (s === 'asc') return a.price - b.price;
        if (s === 'desc') return b.price - a.price;
        if (s === 'name') return a.name.localeCompare(b.name, 'ru');
        if (s === 'new') return (b.tag === 'new' ? 1 : 0) - (a.tag === 'new' ? 1 : 0) || b.id - a.id;
        return (b.tag === 'hit' ? 1 : 0) - (a.tag === 'hit' ? 1 : 0) || b.stock - a.stock;
      });
      return list;
    }

    const title = st.fav ? 'Избранные запчасти'
      : st.cat ? U.cat(st.cat).name
      : st.car ? 'Запчасти для ' + U.carName(U.car(st.car))
      : st.q ? 'Поиск: ' + st.q : 'Каталог запчастей';

    root.innerHTML = '<div class="wrap">' + U.crumbs([[st.cat ? U.cat(st.cat).name : 'Каталог', '']]) +
      '<h1 style="margin:6px 0 4px">' + U.esc(title) + '</h1>' +
      '<p class="muted">Оригинальные детали и проверенные аналоги · склад ' + U.esc(C.region) + '</p>' +
      (st.vin ? '<div class="vinbar">' + U.icon('vin') + '<div><b class="mono">VIN ' + U.esc(st.vin.toUpperCase()) + '</b><br>' +
        (vinMake(st.vin) ? 'Определена марка: <b>' + U.esc(vinMake(st.vin)) + '</b> — показаны совместимые позиции.' : 'Марка по VIN не распознана автоматически, показан весь каталог.') +
        '<div class="small muted" style="margin-top:6px">Точную применимость подтвердит менеджер: <a href="tel:' + U.tel(C.phone) + '">' + U.esc(C.phone) + '</a></div></div></div>' : '') +
      '<div class="catalog"><aside class="filters on-dark" id="filters">' +
      '<div class="fgroup"><h4>Категории</h4><div class="flist">' +
      '<button data-cat="0" class="' + (!st.cat ? 'is-on' : '') + '">Все категории<span class="cnt">' + D.products.length + '</span></button>' +
      D.categories.map(c => '<button data-cat="' + c.id + '" class="' + (st.cat === c.id ? 'is-on' : '') + '">' + U.esc(c.name) +
        '<span class="cnt">' + D.products.filter(p => p.cat === c.id).length + '</span></button>').join('') + '</div></div>' +
      '<div class="fgroup"><h4>Автомобиль</h4><select class="select" data-f="car"><option value="0">Любой автомобиль</option>' +
      D.cars.map(c => '<option value="' + c.id + '"' + (st.car === c.id ? ' selected' : '') + '>' + U.esc(U.carName(c)) + '</option>').join('') + '</select></div>' +
      '<div class="fgroup"><h4>Цена, ₽</h4><div class="frow"><input class="input" type="number" min="0" placeholder="от" data-f="min" value="' + (st.min || '') + '">' +
      '<input class="input" type="number" min="0" placeholder="до" data-f="max" value="' + (st.max || '') + '"></div>' +
      '<button class="btn btn--ghost btn--sm btn--block" type="button" data-apply-price style="margin-top:8px">Применить цену</button></div>' +
      '<div class="fgroup"><h4>Производитель</h4>' +
      brands.map(b => '<label class="check"><input type="checkbox" data-brand="' + U.esc(b) + '"' + (st.brands.indexOf(b) > -1 ? ' checked' : '') + '>' + U.esc(b) + '</label>').join('') + '</div>' +
      '<div class="fgroup"><label class="switch"><input type="checkbox" data-f="stock"' + (st.stock ? ' checked' : '') + '><i></i>Только в наличии</label>' +
      '<label class="switch" style="margin-top:10px"><input type="checkbox" data-f="fav"' + (st.fav ? ' checked' : '') + '><i></i>Только избранное</label></div>' +
      '<button class="btn btn--ghost btn--block btn--sm" type="button" data-reset>Сбросить фильтры</button>' +
      '</aside><div>' +
      '<div class="toolbar"><b id="count"></b><span class="small muted" id="pageinfo"></span>' +
      '<label class="small muted" style="margin-left:auto">Сортировка</label>' +
      '<select class="select" data-f="sort">' +
      [['pop', 'По популярности'], ['asc', 'Сначала дешёвые'], ['desc', 'Сначала дорогие'], ['name', 'По названию'], ['new', 'Новинки']]
        .map(o => '<option value="' + o[0] + '"' + (st.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>' +
      '<div class="viewbtns"><button type="button" data-view="grid" class="' + (st.view === 'grid' ? 'is-on' : '') + '" aria-label="Плитка">' + U.icon('grid') + '</button>' +
      '<button type="button" data-view="list" class="' + (st.view === 'list' ? 'is-on' : '') + '" aria-label="Список">' + U.icon('list') + '</button></div></div>' +
      '<div class="chips" id="chips"></div><div id="results"></div></div></div></div>';

    const results = root.querySelector('#results'), chips = root.querySelector('#chips');
    function renderChips() {
      const items = [];
      if (st.q) items.push(['q', 'Поиск: ' + st.q]);
      if (st.vin) items.push(['vin', 'VIN: ' + st.vin.toUpperCase()]);
      if (st.cat) items.push(['cat', U.cat(st.cat).name]);
      if (st.car) items.push(['car', U.carName(U.car(st.car))]);
      st.brands.forEach(b => items.push(['brand:' + b, b]));
      if (st.min) items.push(['min', 'от ' + U.money(st.min)]);
      if (st.max) items.push(['max', 'до ' + U.money(st.max)]);
      if (st.stock) items.push(['stock', 'В наличии']);
      if (st.fav) items.push(['fav', 'Избранное']);
      chips.innerHTML = items.length
        ? items.map(i => '<button class="chip is-on" data-drop="' + U.esc(i[0]) + '">' + U.esc(i[1]) + '<span class="x">×</span></button>').join('') +
          '<button class="chip" data-reset>Сбросить всё</button>'
        : '';
    }
    function renderResults() {
      const list = filtered(), pages = Math.max(1, Math.ceil(list.length / C.perPage));
      if (st.page > pages) st.page = pages;
      const slice = list.slice((st.page - 1) * C.perPage, st.page * C.perPage);
      root.querySelector('#count').textContent = 'Найдено: ' + list.length + ' ' + U.plural(list.length, ['позиция', 'позиции', 'позиций']);
      root.querySelector('#pageinfo').textContent = pages > 1 ? '· стр. ' + st.page + ' из ' + pages : '';
      let html = slice.length
        ? (st.view === 'list' ? '<div class="results--list">' + slice.map(U.card).join('') + '</div>' : U.cards(slice))
        : '<div class="empty">' + U.icon('search') + '<h3>Ничего не найдено</h3><p class="muted">Измените запрос или сбросьте фильтры — в каталоге ' + D.products.length + ' позиций.</p><button class="btn btn--primary" data-reset>Сбросить фильтры</button></div>';
      if (pages > 1) {
        html += '<div class="pager"><button data-page="' + (st.page - 1) + '"' + (st.page === 1 ? ' disabled' : '') + '>←</button>';
        for (let i = 1; i <= pages; i++) html += '<button data-page="' + i + '" class="' + (i === st.page ? 'is-on' : '') + '">' + i + '</button>';
        html += '<button data-page="' + (st.page + 1) + '"' + (st.page === pages ? ' disabled' : '') + '>→</button></div>';
      }
      results.innerHTML = html;
      renderChips(); syncUrl(); U.reveal(results); U.syncFav();
    }
    function reset() {
      st.q = ''; st.vin = ''; st.cat = 0; st.car = 0; st.brands = []; st.min = 0; st.max = 0;
      st.stock = false; st.fav = false; st.page = 1;
      root.querySelectorAll('[data-brand]').forEach(c => c.checked = false);
      root.querySelector('[data-f=car]').value = '0';
      root.querySelector('[data-f=min]').value = '';
      root.querySelector('[data-f=max]').value = '';
      root.querySelector('[data-f=stock]').checked = false;
      root.querySelector('[data-f=fav]').checked = false;
      root.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('is-on', b.dataset.cat === '0'));
      renderResults();
    }

    root.addEventListener('click', e => {
      const catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        st.cat = Number(catBtn.dataset.cat); st.page = 1;
        root.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('is-on', b === catBtn));
        renderResults(); return;
      }
      if (e.target.closest('[data-reset]')) { reset(); return; }
      if (e.target.closest('[data-apply-price]')) {
        st.min = Number(root.querySelector('[data-f=min]').value) || 0;
        st.max = Number(root.querySelector('[data-f=max]').value) || 0;
        st.page = 1; renderResults(); return;
      }
      const view = e.target.closest('[data-view]');
      if (view) {
        st.view = view.dataset.view;
        root.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('is-on', b === view));
        renderResults(); return;
      }
      const pg = e.target.closest('[data-page]');
      if (pg && !pg.disabled) {
        st.page = Number(pg.dataset.page); renderResults();
        window.scrollTo({ top: root.querySelector('.toolbar').offsetTop - 140, behavior: 'smooth' }); return;
      }
      const drop = e.target.closest('[data-drop]');
      if (drop) {
        const key = drop.dataset.drop;
        if (key.indexOf('brand:') === 0) {
          const b = key.slice(6);
          st.brands = st.brands.filter(x => x !== b);
          const cb = root.querySelector('[data-brand="' + b + '"]'); if (cb) cb.checked = false;
        } else if (key === 'cat' || key === 'car') {
          st[key] = 0;
          root.querySelector('[data-f=car]').value = '0';
          root.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('is-on', b.dataset.cat === '0'));
        } else if (key === 'min' || key === 'max') {
          st[key] = 0; root.querySelector('[data-f=' + key + ']').value = '';
        } else if (key === 'stock' || key === 'fav') {
          st[key] = false; root.querySelector('[data-f=' + key + ']').checked = false;
        } else { st[key] = ''; }
        st.page = 1; renderResults();
      }
    });
    root.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.brand) {
        st.brands = Array.from(root.querySelectorAll('[data-brand]')).filter(c => c.checked).map(c => c.dataset.brand);
        st.page = 1; renderResults(); return;
      }
      const f = t.dataset.f;
      if (!f) return;
      if (f === 'stock' || f === 'fav') st[f] = t.checked;
      else if (f === 'car') st.car = Number(t.value) || 0;
      else if (f === 'sort') st.sort = t.value;
      st.page = 1; renderResults();
    });
    S.on(() => { if (st.fav) renderResults(); });
    renderResults();
  }
};