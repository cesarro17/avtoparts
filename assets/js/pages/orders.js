/* Мои заказы: поиск, фильтр по статусу, детали, повтор, отмена с отменой действия */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
AP.pages.orders = {
  mount(root) {
    const U = AP.ui, S = AP.store, C = AP.cfg;
    const st = { q: '', status: 'all' };
    const FLOW = ['new', 'assembly', 'ready', 'done'];

    root.innerHTML = '<div class="wrap section">' + U.crumbs([['Мои заказы', '']]) +
      '<h1>Мои заказы</h1><p class="muted">Заказы хранятся локально в браузере. Статус обновляет менеджер при подтверждении.</p>' +
      '<div class="toolbar"><input class="input" style="max-width:280px;height:38px" placeholder="Номер заказа или товар" data-q>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-left:auto" data-statuses>' +
      [['all', 'Все'], ['new', 'Новые'], ['assembly', 'В сборке'], ['ready', 'Готовы'], ['done', 'Выданы'], ['cancelled', 'Отменённые']]
        .map(s => '<button class="chip' + (s[0] === 'all' ? ' is-on' : '') + '" data-status="' + s[0] + '">' + s[1] + '</button>').join('') +
      '</div></div><div id="olist"></div></div>';

    const box = root.querySelector('#olist');
    function render() {
      const q = st.q.trim().toLowerCase();
      const list = S.state.orders.filter(o => {
        if (st.status !== 'all' && o.status !== st.status) return false;
        if (!q) return true;
        return (o.num + ' ' + o.name + ' ' + o.items.map(i => i.name + ' ' + i.art + ' ' + i.brand).join(' ')).toLowerCase().indexOf(q) > -1;
      });
      if (!list.length) {
        box.innerHTML = '<div class="empty">' + U.icon('box') + '<h3>Заказов не найдено</h3>' +
          '<p class="muted">Измените фильтр или оформите новый заказ в каталоге.</p>' +
          '<a class="btn btn--primary" href="' + U.link('catalog') + '">В каталог</a></div>';
        U.reveal(box); return;
      }
      box.innerHTML = list.map(o => {
        const meta = U.STATUS[o.status] || U.STATUS.new;
        const date = new Date(o.ts).toLocaleDateString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' });
        const idx = FLOW.indexOf(o.status);
        return '<article class="order" data-num="' + U.esc(o.num) + '" data-reveal>' +
          '<div class="order-head" data-toggle><span class="num">' + U.esc(o.num) + '</span>' +
          '<span class="pill pill--' + meta.tone + '">' + meta.label + '</span>' +
          '<span class="small muted">' + date + ' · ' + U.esc(U.DELIVERY[o.delivery] || '') + '</span>' +
          '<span class="small muted">' + o.items.length + ' ' + U.plural(o.items.length, ['позиция', 'позиции', 'позиций']) + '</span>' +
          '<span class="sum">' + U.money(o.total) + '</span>' +
          '<span class="btn btn--ghost btn--sm">Детали</span></div>' +
          '<div class="order-body">' +
          '<div class="timeline">' + FLOW.map((s, i) => '<div class="' + (o.status !== 'cancelled' && i <= idx ? 'done' : '') + '">' + U.STATUS[s].label + '</div>').join('') + '</div>' +
          '<table class="table"><thead><tr><th>Товар</th><th>Артикул</th><th>Кол-во</th><th>Сумма</th></tr></thead><tbody>' +
          o.items.map(i => '<tr><td><a href="' + U.link('product', { id: i.id }) + '">' + U.esc(i.name) + ' ' + U.esc(i.brand) + '</a></td>' +
            '<td class="mono">' + U.esc(i.art) + '</td><td>' + i.qty + '</td><td><b>' + U.money(i.price * i.qty) + '</b></td></tr>').join('') +
          '</tbody></table>' +
          '<div class="frow" style="flex-wrap:wrap;margin-top:14px">' +
          '<div class="small muted" style="flex:1 1 260px">Получатель: <b>' + U.esc(o.name) + '</b>, ' + U.esc(o.phone) + '<br>' +
          'Доставка: ' + U.esc(U.DELIVERY[o.delivery] || '') + (o.address ? ', ' + U.esc(o.address) : '') + '<br>' +
          'Оплата: ' + U.esc(o.payment) + (o.comment ? '<br>Комментарий: ' + U.esc(o.comment) : '') + '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start">' +
          '<button class="btn btn--primary btn--sm" data-repeat="' + U.esc(o.num) + '">Повторить заказ</button>' +
          '<button class="btn btn--ghost btn--sm" data-copy="' + U.esc(o.num) + '">' + U.icon('copy') + 'Номер</button>' +
          (o.status !== 'cancelled' && o.status !== 'done' ? '<button class="btn btn--ghost btn--sm" data-cancel="' + U.esc(o.num) + '">Отменить</button>' : '') +
          '</div></div></div></article>';
      }).join('');
      U.reveal(box);
    }

    root.addEventListener('click', e => {
      const head = e.target.closest('[data-toggle]');
      if (head) { head.closest('.order').classList.toggle('is-open'); return; }
      const chip = e.target.closest('[data-status]');
      if (chip) {
        st.status = chip.dataset.status;
        root.querySelectorAll('[data-status]').forEach(c => c.classList.toggle('is-on', c === chip));
        render(); return;
      }
      const rep = e.target.closest('[data-repeat]');
      if (rep) {
        const n = S.repeat(rep.dataset.repeat);
        U.toast(n + ' ' + U.plural(n, ['позиция', 'позиции', 'позиций']) + ' добавлено в корзину', { label: 'Открыть', fn: () => U.go('cart') });
        return;
      }
      const cancel = e.target.closest('[data-cancel]');
      if (cancel) {
        const num = cancel.dataset.cancel;
        const prev = S.setOrderStatus(num, 'cancelled');
        U.toast('Заказ ' + num + ' отменён', { tone: 'warn', label: 'Вернуть', ms: 6500, fn: () => S.setOrderStatus(num, prev) });
      }
    });
    root.addEventListener('input', e => {
      if (e.target.dataset.q !== undefined) { st.q = e.target.value; render(); }
    });
    S.on(render);
    render();
  }
};