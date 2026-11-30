/* Состояние: корзина, избранное, заказы, промокод, история просмотров */
window.AP = window.AP || {};
(function () {
  const KEY = 'ap_state_v1';
  const subs = [];
  const product = id => AP.data.products.find(p => p.id === Number(id)) || null;

  function seedOrders() {
    const mk = (num, days, status, ids, delivery) => {
      const items = ids.map(([id, qty]) => {
        const p = product(id);
        return { id: p.id, name: p.name, brand: p.brand, art: p.art, price: p.price, qty };
      });
      const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
      const ship = delivery === 'pickup' || sub >= AP.cfg.delivery.freeFrom ? 0 : AP.cfg.delivery.courier;
      return {
        num, ts: Date.now() - days * 864e5, name: 'Антон Попов', phone: AP.cfg.phone2,
        email: '', address: delivery === 'pickup' ? AP.cfg.addressFull : 'Волгоград, ул. Землячки, 19д, кв. 42',
        comment: '', delivery, payment: delivery === 'pickup' ? 'Наличными при получении' : 'Картой при получении',
        items, subtotal: sub, discount: 0, shipping: ship, total: sub + ship, status
      };
    };
    return [
      mk('AP-482106', 2, 'ready', [[17, 1], [1, 2], [3, 1]], 'pickup'),
      mk('AP-471330', 13, 'done', [[5, 1], [7, 2]], 'courier')
    ];
  }

  function normalize(s) {
    s = s || {};
    return {
      cart: Array.isArray(s.cart) ? s.cart.filter(i => product(i.id)) : [],
      fav: Array.isArray(s.fav) ? s.fav.filter(id => product(id)) : [],
      orders: Array.isArray(s.orders) ? s.orders : seedOrders(),
      promo: s.promo || null,
      recent: Array.isArray(s.recent) ? s.recent.filter(id => product(id)) : []
    };
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return normalize(JSON.parse(raw)); } catch (e) {}
    return normalize(null);
  }
  const state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function emit() { save(); subs.forEach(fn => { try { fn(state); } catch (e) { console.error(e); } }); }

  function totals(mode) {
    const sub = state.cart.reduce((s, i) => { const p = product(i.id); return s + (p ? p.price * i.qty : 0); }, 0);
    const disc = state.promo ? Math.round(sub * state.promo.percent / 100) : 0;
    const base = sub - disc;
    let ship = 0;
    if (state.cart.length) {
      if (mode === 'tk') ship = AP.cfg.delivery.tk;
      else if (mode !== 'pickup') ship = base >= AP.cfg.delivery.freeFrom ? 0 : AP.cfg.delivery.courier;
    }
    return { sub, disc, ship, total: base + ship, left: Math.max(0, AP.cfg.delivery.freeFrom - base) };
  }

  AP.store = {
    state, product, totals,
    on(fn) { subs.push(fn); },
    count() { return state.cart.reduce((s, i) => s + i.qty, 0); },
    add(id, qty) {
      const p = product(id); if (!p) return null;
      qty = Math.max(1, Math.min(99, Number(qty) || 1));
      const line = state.cart.find(i => i.id === p.id);
      if (line) line.qty = Math.min(99, line.qty + qty); else state.cart.push({ id: p.id, qty });
      emit(); return p;
    },
    setQty(id, qty) {
      qty = Math.max(0, Math.min(99, Number(qty) || 0));
      if (!qty) return this.remove(id);
      const line = state.cart.find(i => i.id === Number(id));
      if (line) { line.qty = qty; emit(); }
      return null;
    },
    remove(id) {
      const idx = state.cart.findIndex(i => i.id === Number(id));
      if (idx < 0) return null;
      const entry = { item: state.cart[idx], index: idx };
      state.cart.splice(idx, 1); emit(); return entry;
    },
    restore(entry) {
      if (!entry || !entry.item) return;
      state.cart.splice(Math.min(entry.index, state.cart.length), 0, entry.item); emit();
    },
    clear() { const backup = state.cart.slice(); state.cart = []; emit(); return backup; },
    restoreCart(items) { state.cart = items.slice(); emit(); },
    isFav(id) { return state.fav.indexOf(Number(id)) > -1; },
    toggleFav(id) {
      id = Number(id); const i = state.fav.indexOf(id);
      if (i > -1) state.fav.splice(i, 1); else state.fav.push(id);
      emit(); return i < 0;
    },
    applyPromo(code) {
      code = String(code || '').trim().toUpperCase();
      const percent = AP.cfg.promos[code];
      if (!percent) { state.promo = null; emit(); return { ok: false, message: 'Промокод не найден' }; }
      state.promo = { code, percent }; emit();
      return { ok: true, message: 'Промокод ' + code + ' — скидка ' + percent + '%' };
    },
    clearPromo() { state.promo = null; emit(); },
    pushRecent(id) {
      id = Number(id);
      state.recent = [id].concat(state.recent.filter(x => x !== id)).slice(0, 6);
      save();
    },
    createOrder(form) {
      const t = totals(form.delivery);
      const items = state.cart.map(i => {
        const p = product(i.id);
        return { id: p.id, name: p.name, brand: p.brand, art: p.art, price: p.price, qty: i.qty };
      });
      const order = {
        num: 'AP-' + String(Date.now()).slice(-6), ts: Date.now(),
        name: form.name, phone: form.phone, email: form.email || '', address: form.address || '',
        comment: form.comment || '', delivery: form.delivery, payment: form.payment,
        items, subtotal: t.sub, discount: t.disc, shipping: t.ship, total: t.total, status: 'new'
      };
      state.orders.unshift(order); state.cart = []; state.promo = null; emit();
      return order;
    },
    setOrderStatus(num, status) {
      const o = state.orders.find(x => x.num === num); if (!o) return null;
      const prev = o.status; o.status = status; emit(); return prev;
    },
    repeat(num) {
      const o = state.orders.find(x => x.num === num); if (!o) return 0;
      o.items.forEach(i => { if (product(i.id)) this.add(i.id, i.qty); });
      return o.items.length;
    }
  };
})();