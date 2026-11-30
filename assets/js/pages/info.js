/* Доставка и оплата + Контакты */
window.AP = window.AP || {}; AP.pages = AP.pages || {};
(function () {
  const U = () => AP.ui, C = () => AP.cfg;

  AP.pages.delivery = {
    mount(root) {
      const u = U(), c = C();
      root.innerHTML = '<div class="wrap section">' + u.crumbs([['Доставка и оплата', '']]) +
        '<h1>Доставка и оплата</h1><p class="lead">Отгружаем со склада в Волгограде и возим позиции под заказ от пяти дистрибьюторов.</p>' +
        '<div class="infogrid" style="margin:20px 0">' +
        [['box', 'Самовывоз', 'Сегодня через 30 минут', 'бесплатно'],
         ['truck', 'Курьер по городу', 'В день заказа до 16:00', u.money(c.delivery.courier)],
         ['pin', 'ТК по России', 'СДЭК, ПЭК, Деловые линии · 2–7 дней', 'от ' + u.money(c.delivery.tk)]]
          .map(x => '<div class="panel" data-reveal>' + u.icon(x[0]) + '<h3 style="margin-top:10px">' + x[1] + '</h3>' +
            '<p class="muted small">' + x[2] + '</p><div class="price" style="font-size:18px">' + x[3] + '</div></div>').join('') +
        '</div>' +
        '<div class="panel" data-reveal><h2>Тарифы и сроки</h2>' +
        '<table class="table"><thead><tr><th>Способ</th><th>Срок</th><th>Стоимость</th></tr></thead><tbody>' +
        '<tr><td>Самовывоз · ' + u.esc(c.addressFull) + '</td><td>Сегодня, через 30 минут</td><td>Бесплатно</td></tr>' +
        '<tr><td>Курьер по ' + u.esc(c.region) + '</td><td>В день заказа при оформлении до 16:00</td><td>' + u.money(c.delivery.courier) + ', от ' + u.money(c.delivery.freeFrom) + ' — бесплатно</td></tr>' +
        '<tr><td>Транспортная компания</td><td>2–7 дней</td><td>от ' + u.money(c.delivery.tk) + '</td></tr>' +
        '<tr><td>Позиция под заказ</td><td>1–5 дней от поставщика</td><td>По тарифу выбранной доставки</td></tr>' +
        '</tbody></table></div>' +
        '<div class="frow" style="margin-top:16px;flex-wrap:wrap">' +
        '<div class="panel" data-reveal style="flex:1 1 320px"><h2>Оплата</h2><ul>' +
        '<li>Наличными при получении</li><li>Картой курьеру или на кассе склада</li>' +
        '<li>Безналичный расчёт для СТО и юрлиц: счёт, УПД</li><li>Позиции под заказ — предоплата 30%</li></ul></div>' +
        '<div class="panel" data-reveal style="flex:1 1 320px"><h2>Гарантия и возврат</h2><ul>' +
        '<li>Гарантия 12 месяцев на большинство позиций</li><li>Возврат надлежащего товара — 14 дней</li>' +
        '<li>Брак — по акту рекламации, рассмотрение до 10 дней</li><li>Масла и электрика после вскрытия не возвращаются</li></ul></div></div>' +
        '<h2 style="margin-top:26px">Частые вопросы</h2>' +
        [['Как подобрать деталь точно?', 'Пришлите VIN менеджеру — сверим применимость по оригинальному каталогу и предложим аналоги с наличием и сроками.'],
         ['Можно заказать без предоплаты?', 'Да, складские позиции — с оплатой при получении. Детали под заказ отправляем после предоплаты 30%.'],
         ['Работаете с автосервисами?', 'Да: оптовый прайс, персональный менеджер, отсрочка платежа и доставка по графику. Условия — по телефону ' + c.phone + '.'],
         ['Что если деталь не подошла?', 'Возврат в течение 14 дней при сохранении упаковки и товарного вида. Мы перезаложим правильную позицию со скидкой на доставку.']]
          .map(f => '<details class="faq" data-reveal><summary>' + f[0] + '</summary><div class="faq-body">' + f[1] + '</div></details>').join('') +
        '<div class="cta" style="margin-top:24px" data-reveal><div><h2 style="margin:0 0 6px">Остались вопросы по срокам?</h2>' +
        '<p>Менеджер проверит наличие на складе и у поставщиков за пару минут.</p></div>' +
        '<a class="btn btn--primary btn--lg" href="tel:' + u.tel(c.phone) + '">' + u.icon('phone') + u.esc(c.phone) + '</a></div></div>';
      u.reveal(root);
    }
  };

  AP.pages.contacts = {
    mount(root) {
      const u = U(), c = C();
      const roads = '<svg viewBox="0 0 800 320" preserveAspectRatio="none" aria-hidden="true">' +
        '<g stroke="#c3d2e2" stroke-width="14" fill="none" opacity=".85">' +
        '<path d="M-20 90H820M-20 230H820M140 -20V340M470 -20V340M660 -20V340"/></g>' +
        '<g stroke="#dbe5f0" stroke-width="4" fill="none">' +
        '<path d="M-20 160H820M300 -20V340M-20 40H820"/></g>' +
        '<g fill="#cfdae8" opacity=".8"><rect x="180" y="110" width="90" height="60" rx="6"/><rect x="320" y="180" width="110" height="40" rx="6"/>' +
        '<rect x="520" y="100" width="100" height="70" rx="6"/><rect x="690" y="240" width="80" height="50" rx="6"/></g>' +
        '<path d="M-20 300C160 280 300 320 470 290S700 250 820 270" stroke="#9fc6ea" stroke-width="18" fill="none" opacity=".7"/></svg>';

      root.innerHTML = '<div class="wrap section">' + u.crumbs([['Контакты', '']]) +
        '<h1>Контакты и подбор по VIN</h1><p class="lead">Склад-магазин в центре Волгограда. Приезжайте или пришлите VIN — соберём заказ к вашему приезду.</p>' +
        '<div class="infogrid" style="margin:20px 0">' +
        '<div class="panel" data-reveal>' + u.icon('pin') + '<h3 style="margin-top:10px">Адрес склада</h3>' +
        '<p>' + u.esc(c.addressFull) + '</p><p class="muted small">Вход со стороны двора, вывеска «АвтоПартс». Парковка для клиентов.</p>' +
        '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="' + u.esc(c.mapUrl) + '">Открыть карту</a></div>' +
        '<div class="panel" data-reveal>' + u.icon('phone') + '<h3 style="margin-top:10px">Связь</h3>' +
        '<p><a href="tel:' + u.tel(c.phone) + '"><b>' + u.esc(c.phone) + '</b></a><br><a href="tel:' + u.tel(c.phone2) + '">' + u.esc(c.phone2) + '</a></p>' +
        '<p><a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a></p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn--primary btn--sm" href="https://wa.me/' + u.esc(c.whatsapp) + '">WhatsApp</a>' +
        '<a class="btn btn--blue btn--sm" href="https://t.me/' + u.esc(c.telegram) + '">Telegram</a></div></div>' +
        '<div class="panel" data-reveal>' + u.icon('clock') + '<h3 style="margin-top:10px">Режим работы</h3>' +
        '<p>' + u.esc(c.hours) + '</p><table class="kv"><tr><td>Отгрузка со склада</td><td>до 18:00</td></tr>' +
        '<tr><td>Приём заявок онлайн</td><td>круглосуточно</td></tr><tr><td>Опт и СТО</td><td>Пн–Пт 9:00–18:00</td></tr></table></div>' +
        '</div>' +
        '<div class="map" data-reveal>' + roads +
        '<div class="pin"><b>АвтоПартс · ' + u.esc(c.address) + '</b><i></i></div>' +
        '<a class="btn btn--dark btn--sm maplink" target="_blank" rel="noopener" href="' + u.esc(c.mapUrl) + '">Маршрут в Яндекс.Картах</a></div>' +
        '<div class="cartlayout" style="margin-top:22px">' +
        '<form class="panel" id="lead" novalidate data-reveal><h2>Заявка на подбор</h2>' +
        '<p class="muted small">Опишите деталь или пришлите VIN — ответим в рабочее время в течение 15 минут.</p>' +
        '<div class="frow" style="flex-wrap:wrap">' +
        '<label class="field" style="flex:1 1 200px"><span>Имя *</span><input class="input" name="name" placeholder="Как к вам обращаться"></label>' +
        '<label class="field" style="flex:1 1 200px"><span>Телефон или e-mail *</span><input class="input" name="contact" placeholder="+7 ... или mail@example.ru"></label></div>' +
        '<label class="field"><span>VIN или название детали *</span><textarea class="textarea" name="message" placeholder="XTA219010K0564020 — передние колодки и диски"></textarea></label>' +
        '<button class="btn btn--primary" type="submit">Отправить заявку</button>' +
        '<div id="leadok"></div></form>' +
        '<aside class="panel summary" data-reveal><h3>Реквизиты</h3><table class="kv">' +
        '<tr><td>Наименование</td><td>' + u.esc(c.legal) + '</td></tr><tr><td>ИНН</td><td class="mono">' + u.esc(c.inn) + '</td></tr>' +
        '<tr><td>Адрес</td><td>' + u.esc(c.addressFull) + '</td></tr><tr><td>E-mail</td><td>' + u.esc(c.email) + '</td></tr></table>' +
        '<div class="note" style="margin-top:14px">' + u.icon('info') + '<div>Отпуск товара юрлицам — по доверенности или печати организации.</div></div>' +
        '<h3 style="margin-top:18px">Поставщики</h3>' +
        AP.data.suppliers.map(s => '<div class="small" style="padding:7px 0;border-bottom:1px dashed var(--line)"><b>' + u.esc(s.name) + '</b><br>' +
          '<span class="muted">' + u.esc(s.address) + ' · ' + s.days + ' ' + u.plural(s.days, ['день', 'дня', 'дней']) + '</span></div>').join('') +
        '</aside></div></div>';

      const form = root.querySelector('#lead');
      form.addEventListener('submit', e => {
        e.preventDefault();
        form.querySelectorAll('.is-bad').forEach(i => i.classList.remove('is-bad'));
        form.querySelectorAll('.err').forEach(x => x.remove());
        let bad = null;
        [['name', 2, 'Укажите имя'], ['contact', 5, 'Укажите телефон или e-mail'], ['message', 5, 'Опишите деталь или VIN']].forEach(([n, len, msg]) => {
          const input = form.querySelector('[name=' + n + ']');
          if (input.value.trim().length < len) {
            input.classList.add('is-bad');
            const s = document.createElement('span'); s.className = 'err'; s.textContent = msg;
            input.parentNode.appendChild(s); if (!bad) bad = input;
          }
        });
        if (bad) { bad.focus(); u.toast('Заполните отмеченные поля', { tone: 'warn' }); return; }
        const name = form.querySelector('[name=name]').value.trim();
        form.reset();
        form.querySelector('#leadok').innerHTML = '<div class="note" style="margin-top:14px;background:rgba(18,183,106,.1);border-color:var(--acid)">' +
          u.icon('check') + '<div><b>' + u.esc(name) + '</b>, заявка принята. Менеджер свяжется с вами в рабочее время. Срочно — <a href="tel:' + u.tel(c.phone) + '">' + u.esc(c.phone) + '</a>.</div></div>';
        u.toast('Заявка на подбор отправлена');
      });
      u.reveal(root);
    }
  };
})();