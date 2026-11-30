/* Оформление заказа: валидация, способы доставки и оплаты, подтверждение */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
AP.pages.checkout = {
  mount(root) {
    const U = AP.ui, S = AP.store, C = AP.cfg;
    let done = null;

    const opt = (name, value, title, sub, cost, checked) =>
      '<label class="optcard' + (checked ? ' is-on' : '') + '"><input type="radio" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + '>' +
      '<span><b>' + title + '</b><span>' + sub + '</span></span><span class="cost">' + cost + '</span></label>';

    function success(o) {
      root.innerHTML = '<div class="wrap section"><div class="success" data-reveal>' +
        '<div class="tick">' + U.icon('check') + '</div>' +
        '<span class="eyebrow"><i class="dot"></i>Заказ принят</span>' +
        '<h1 style="margin:10px 0 6px">№ <span class="mono">' + U.esc(o.num) + '</span></h1>' +
        '<p class="muted">' + U.esc(o.name) + ', менеджер перезвонит на ' + U.esc(o.phone) + ' в течение 15 минут в рабочее время и подтвердит наличие.</p>' +
        '<div class="panel" style="text-align:left;margin:18px 0">' +
        o.items.map(i => '<div class="sumrow"><span>' + U.esc(i.name) + ' ' + U.esc(i.brand) + ' × ' + i.qty + '</span><b>' + U.money(i.price * i.qty) + '</b></div>').join('') +
        (o.discount ? '<div class="sumrow"><span>Скидка</span><b>−' + U.money(o.discount) + '</b></div>' : '') +
        '<div class="sumrow"><span>' + U.esc(U.DELIVERY[o.delivery]) + '</span><b>' + (o.shipping ? U.money(o.shipping) : 'бесплатно') + '</b></div>' +
        '<div class="sumrow total"><span>Итого</span><span>' + U.money(o.total) + '</span></div>' +
        '<div class="small muted" style="margin-top:10px">Оплата: ' + U.esc(o.payment) + (o.address ? '<br>Адрес: ' + U.esc(o.address) : '') + '</div></div>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
        '<a class="btn btn--primary" href="' + U.link('orders') + '">Мои заказы</a>' +
        '<button class="btn btn--ghost" data-copy="' + U.esc(o.num) + '">' + U.icon('copy') + 'Номер заказа</button>' +
        '<a class="btn btn--ghost" href="https://wa.me/' + U.esc(C.whatsapp) + '?text=' + encodeURIComponent('Заказ ' + o.num) + '">WhatsApp</a>' +
        '<a class="btn btn--dark" href="' + U.link('catalog') + '">В каталог</a></div></div></div>';
      U.reveal(root);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function summary() {
      const box = root.querySelector('#sum'); if (!box) return;
      const mode = (root.querySelector('[name=delivery]:checked') || {}).value || 'courier';
      const t = S.totals(mode);
      box.innerHTML = '<h3>Ваш заказ</h3>' +
        S.state.cart.map(i => { const p = S.product(i.id); return '<div class="sumrow"><span>' + U.esc(p.name) + ' × ' + i.qty + '</span><b>' + U.money(p.price * i.qty) + '</b></div>'; }).join('') +
        (t.disc ? '<div class="sumrow"><span>Скидка</span><b style="color:var(--acid)">−' + U.money(t.disc) + '</b></div>' : '') +
        '<div class="sumrow"><span>Доставка</span><b>' + (t.ship ? U.money(t.ship) : 'бесплатно') + '</b></div>' +
        '<div class="sumrow total"><span>Итого</span><span>' + U.money(t.total) + '</span></div>' +
        '<div class="note" style="margin-top:12px">' + U.icon('info') + '<div>Данные никуда не отправляются: заказ сохраняется в вашем браузере и появится в разделе «Мои заказы».</div></div>';
      const addr = root.querySelector('#addrfield');
      if (addr) addr.classList.toggle('hide', mode === 'pickup');
    }

    function render() {
      if (done) { success(done); return; }
      if (!S.state.cart.length) {
        root.innerHTML = '<div class="wrap section"><h1>Оформление заказа</h1><div class="empty">' + U.icon('cart') +
          '<h3>В корзине нет товаров</h3><p class="muted">Добавьте детали — и вернитесь к оформлению.</p>' +
          '<a class="btn btn--primary" href="' + U.link('catalog') + '">В каталог</a></div></div>';
        U.reveal(root); return;
      }
      root.innerHTML = '<div class="wrap section">' + U.crumbs([['Корзина', U.link('cart')], ['Оформление', '']]) +
        '<div class="steps-mini"><a href="' + U.link('cart') + '">1. Корзина</a> → <b>2. Оформление</b> → 3. Подтверждение</div>' +
        '<h1>Оформление заказа</h1><div class="cartlayout">' +
        '<form class="panel" id="cform" novalidate>' +
        '<h3>Контактные данные</h3>' +
        '<div class="frow" style="flex-wrap:wrap">' +
        '<label class="field" style="flex:1 1 220px"><span>ФИО *</span><input class="input" name="name" placeholder="Иванов Иван Иванович" autocomplete="name"></label>' +
        '<label class="field" style="flex:1 1 200px"><span>Телефон *</span><input class="input" name="phone" placeholder="+7 (___) ___-__-__" inputmode="tel" autocomplete="tel"></label>' +
        '<label class="field" style="flex:1 1 200px"><span>E-mail</span><input class="input" name="email" type="email" placeholder="mail@example.ru" autocomplete="email"></label></div>' +
        '<hr class="hr"><h3>Доставка</h3><div class="optgrid">' +
        opt('delivery', 'pickup', 'Самовывоз со склада', U.esc(C.addressFull) + ' · сегодня через 30 минут', 'бесплатно', false) +
        opt('delivery', 'courier', 'Курьер по ' + U.esc(C.region), 'В день заказа при оформлении до 16:00', U.money(C.delivery.courier), true) +
        opt('delivery', 'tk', 'Транспортная компания', 'СДЭК, ПЭК, Деловые линии · 2–7 дней', 'от ' + U.money(C.delivery.tk), false) +
        '</div>' +
        '<label class="field" id="addrfield"><span>Адрес доставки *</span><input class="input" name="address" placeholder="Улица, дом, квартира" autocomplete="street-address"></label>' +
        '<hr class="hr"><h3>Оплата</h3><div class="optgrid">' +
        opt('payment', 'Наличными при получении', 'Наличными при получении', 'Курьеру или на кассе склада', '', true) +
        opt('payment', 'Картой при получении', 'Картой при получении', 'Терминал у курьера и в магазине', '', false) +
        opt('payment', 'Безналичный расчёт', 'Безналичный расчёт', 'Счёт и УПД для СТО и юрлиц', '', false) +
        '</div>' +
        '<label class="field"><span>Комментарий · VIN, пожелания по срокам</span><textarea class="textarea" name="comment" placeholder="VIN автомобиля — проверим применимость до отгрузки"></textarea></label>' +
        '<label class="check"><input type="checkbox" name="agree"><span>Согласен на обработку персональных данных и условия возврата</span></label>' +
        '<div id="formerr"></div>' +
        '<button class="btn btn--primary btn--lg" type="submit" style="margin-top:10px">Подтвердить заказ ' + U.icon('arrow') + '</button>' +
        '</form><aside class="panel summary" id="sum"></aside></div></div>';
      summary();
      U.reveal(root);
    }

    function setError(input, message) {
      input.classList.add('is-bad');
      const old = input.parentNode.querySelector('.err'); if (old) old.remove();
      const s = document.createElement('span'); s.className = 'err'; s.textContent = message;
      input.parentNode.appendChild(s);
    }
    function clearErrors(form) {
      form.querySelectorAll('.is-bad').forEach(i => i.classList.remove('is-bad'));
      form.querySelectorAll('.err').forEach(e => e.remove());
      form.querySelector('#formerr').innerHTML = '';
    }

    root.addEventListener('change', e => {
      if (e.target.name === 'delivery' || e.target.name === 'payment') {
        const group = e.target.name;
        root.querySelectorAll('[name=' + group + ']').forEach(r => r.closest('.optcard').classList.toggle('is-on', r.checked));
        summary();
      }
    });
    root.addEventListener('blur', e => {
      if (e.target.name !== 'phone') return;
      let d = e.target.value.replace(/\D/g, '');
      if (!d) return;
      if (d[0] === '8') d = '7' + d.slice(1);
      if (d.length === 10) d = '7' + d;
      if (d.length === 11) e.target.value = '+7 (' + d.slice(1, 4) + ') ' + d.slice(4, 7) + '-' + d.slice(7, 9) + '-' + d.slice(9, 11);
    }, true);
    root.addEventListener('submit', e => {
      const form = e.target.closest('#cform'); if (!form) return;
      e.preventDefault();
      clearErrors(form);
      const get = n => (form.querySelector('[name=' + n + ']') || {}).value || '';
      const mode = (form.querySelector('[name=delivery]:checked') || {}).value || 'courier';
      let bad = null;
      const need = (n, msg, test) => {
        const input = form.querySelector('[name=' + n + ']');
        if (!test(get(n).trim())) { setError(input, msg); if (!bad) bad = input; }
      };
      need('name', 'Укажите имя и фамилию', v => v.length >= 3);
      need('phone', 'Введите телефон полностью', v => v.replace(/\D/g, '').length >= 10);
      const email = get('email').trim();
      if (email && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) { setError(form.querySelector('[name=email]'), 'Проверьте e-mail'); if (!bad) bad = form.querySelector('[name=email]'); }
      if (mode !== 'pickup') need('address', 'Укажите адрес доставки', v => v.length >= 6);
      if (!form.querySelector('[name=agree]').checked) {
        form.querySelector('#formerr').innerHTML = '<div class="note" style="background:rgba(226,61,46,.08);border-color:var(--brake)">' + U.icon('info') + '<div>Отметьте согласие на обработку данных.</div></div>';
        if (!bad) bad = form.querySelector('[name=agree]');
      }
      if (bad) { bad.focus(); U.toast('Проверьте отмеченные поля', { tone: 'warn' }); return; }
      done = S.createOrder({
        name: get('name').trim(), phone: get('phone').trim(), email: email,
        address: mode === 'pickup' ? C.addressFull : get('address').trim(),
        comment: get('comment').trim(), delivery: mode,
        payment: (form.querySelector('[name=payment]:checked') || {}).value || 'Наличными при получении'
      });
      U.toast('Заказ ' + done.num + ' создан');
      success(done);
    });

    S.on(() => { if (!done) { if (!S.state.cart.length) render(); else summary(); } });
    render();
  }
};