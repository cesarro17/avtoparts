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

  /* Векторные «студийные» иллюстрации деталей */
  const FIG = {
    oilfilter: '<ellipse cx="100" cy="121" rx="38" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<rect x="70" y="32" width="60" height="82" rx="9" fill="currentColor"/>' +
      '<rect x="70" y="32" width="60" height="82" rx="9" fill="#0b1017" opacity=".1"/>' +
      '<rect x="77" y="41" width="14" height="64" rx="7" fill="#fff" opacity=".22"/>' +
      '<ellipse cx="100" cy="32" rx="30" ry="9.5" fill="currentColor"/>' +
      '<ellipse cx="100" cy="32" rx="30" ry="9.5" fill="#0b1017" opacity=".12"/>' +
      '<ellipse cx="100" cy="31" rx="19" ry="5.6" fill="#0b1017" opacity=".22"/>' +
      '<ellipse cx="100" cy="30.5" rx="9" ry="2.8" fill="#fff" opacity=".32"/>' +
      '<path d="M78 102h44" stroke="#0b1017" stroke-opacity=".16" stroke-width="2"/>' +
      '<path d="M78 108h44" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>',
    airfilter: '<ellipse cx="100" cy="118" rx="50" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<rect x="42" y="42" width="116" height="66" rx="8" fill="currentColor"/>' +
      '<rect x="42" y="42" width="116" height="66" rx="8" fill="#0b1017" opacity=".07"/>' +
      '<rect x="50" y="50" width="100" height="50" rx="4" fill="#f6f9fb"/>' +
      '<path d="M58 50v50M68 50v50M78 50v50M88 50v50M98 50v50M108 50v50M118 50v50M128 50v50M138 50v50" stroke="currentColor" stroke-opacity=".38" stroke-width="4"/>' +
      '<rect x="50" y="50" width="100" height="9" fill="#fff" opacity=".6"/>' +
      '<rect x="42" y="99" width="116" height="9" fill="#0b1017" opacity=".12"/>',
    cabin: '<ellipse cx="100" cy="118" rx="48" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<rect x="44" y="44" width="112" height="62" rx="7" fill="#414b55"/>' +
      '<rect x="52" y="52" width="96" height="46" rx="3" fill="#e6ebf0"/>' +
      '<path d="M60 52v46M70 52v46M80 52v46M90 52v46M100 52v46M110 52v46M120 52v46M130 52v46M140 52v46" stroke="#9aa4ae" stroke-width="3"/>' +
      '<rect x="52" y="62" width="96" height="20" fill="#414b55" opacity=".82"/>' +
      '<rect x="44" y="44" width="112" height="8" rx="4" fill="#fff" opacity=".14"/>',
    pads: '<ellipse cx="100" cy="122" rx="52" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<g transform="rotate(4 100 62)">' +
      '<rect x="52" y="38" width="96" height="22" rx="5" fill="#5b6570"/>' +
      '<rect x="52" y="38" width="96" height="7" rx="3.5" fill="#fff" opacity=".16"/>' +
      '<rect x="52" y="57" width="96" height="16" rx="5" fill="currentColor"/>' +
      '<rect x="52" y="57" width="96" height="16" rx="5" fill="#0b1017" opacity=".1"/>' +
      '</g>' +
      '<g transform="rotate(-6 100 85)">' +
      '<rect x="44" y="72" width="112" height="26" rx="6" fill="#5b6570"/>' +
      '<rect x="44" y="72" width="112" height="8" rx="4" fill="#fff" opacity=".16"/>' +
      '<rect x="44" y="95" width="112" height="18" rx="6" fill="currentColor"/>' +
      '<rect x="44" y="95" width="112" height="18" rx="6" fill="#0b1017" opacity=".08"/>' +
      '<circle cx="100" cy="80" r="6" fill="#0b1017" opacity=".3"/>' +
      '</g>',
    disc: '<ellipse cx="100" cy="123" rx="47" ry="8" fill="#0b1017" opacity=".1"/>' +
      '<circle cx="100" cy="74" r="48" fill="currentColor"/>' +
      '<circle cx="100" cy="74" r="48" fill="#0b1017" opacity=".1"/>' +
      '<circle cx="100" cy="74" r="41" fill="#e9eef3"/>' +
      '<circle cx="100" cy="74" r="41" fill="currentColor" opacity=".13"/>' +
      '<circle cx="100" cy="74" r="41" fill="none" stroke="#0b1017" stroke-opacity=".1" stroke-width="2"/>' +
      '<g fill="#0b1017" opacity=".28">' +
      '<circle cx="100" cy="45" r="3.2"/><circle cx="129" cy="74" r="3.2"/><circle cx="100" cy="103" r="3.2"/><circle cx="71" cy="74" r="3.2"/>' +
      '<circle cx="120" cy="53" r="3.2"/><circle cx="121" cy="95" r="3.2"/><circle cx="80" cy="95" r="3.2"/><circle cx="79" cy="53" r="3.2"/>' +
      '</g>' +
      '<circle cx="100" cy="74" r="19" fill="currentColor"/>' +
      '<circle cx="100" cy="74" r="19" fill="#0b1017" opacity=".12"/>' +
      '<circle cx="100" cy="74" r="7.5" fill="#e9eef3"/>' +
      '<path d="M63 39a48 48 0 0118-9" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>',
    spark: '<ellipse cx="100" cy="126" rx="26" ry="6" fill="#0b1017" opacity=".1"/>' +
      '<rect x="91" y="18" width="18" height="34" rx="8" fill="#f4f7fa"/>' +
      '<path d="M91 28h18M91 36h18M91 44h18" stroke="#c2ccd6" stroke-width="2"/>' +
      '<rect x="84" y="50" width="32" height="12" rx="3" fill="currentColor"/>' +
      '<rect x="84" y="50" width="32" height="12" rx="3" fill="#0b1017" opacity=".08"/>' +
      '<path d="M86 62h28l5 9H81z" fill="#8e99a4"/>' +
      '<rect x="86" y="71" width="28" height="30" fill="#8e99a4"/>' +
      '<path d="M86 78h28M86 86h28M86 94h28" stroke="#6f7a85" stroke-width="2"/>' +
      '<path d="M97 101h6v9h-6z" fill="#5d6771"/>' +
      '<path d="M103 110h12" stroke="#5d6771" stroke-width="3" stroke-linecap="round"/>',
    belt: '<ellipse cx="100" cy="120" rx="44" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<path d="M66 34h68a22 22 0 0122 22v40a22 22 0 01-22 22H66a22 22 0 01-22-22V56a22 22 0 0122-22z" fill="currentColor"/>' +
      '<path d="M66 34h68a22 22 0 0122 22v40a22 22 0 01-22 22H66a22 22 0 01-22-22V56a22 22 0 0122-22z" fill="#0b1017" opacity=".08"/>' +
      '<path d="M66 50h68a10 10 0 0110 10v30a10 10 0 01-10 10H66a10 10 0 01-10-10V60a10 10 0 0110-10z" fill="#fff" opacity=".92"/>' +
      '<g fill="currentColor" opacity=".55">' +
      '<rect x="56" y="60" width="4" height="8" rx="1"/><rect x="56" y="78" width="4" height="8" rx="1"/>' +
      '<rect x="140" y="60" width="4" height="8" rx="1"/><rect x="140" y="78" width="4" height="8" rx="1"/>' +
      '<rect x="80" y="36" width="8" height="4" rx="1"/><rect x="112" y="36" width="8" height="4" rx="1"/>' +
      '<rect x="80" y="104" width="8" height="4" rx="1"/><rect x="112" y="104" width="8" height="4" rx="1"/>' +
      '</g>' +
      '<path d="M56 70v20" stroke="#fff" stroke-opacity=".3" stroke-width="4"/>',
    pulley: '<ellipse cx="100" cy="119" rx="43" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<circle cx="100" cy="74" r="44" fill="currentColor"/>' +
      '<circle cx="100" cy="74" r="44" fill="#0b1017" opacity=".08"/>' +
      '<circle cx="100" cy="74" r="35" fill="none" stroke="#fff" stroke-opacity=".24" stroke-width="3"/>' +
      '<circle cx="100" cy="74" r="27" fill="none" stroke="#0b1017" stroke-opacity=".14" stroke-width="3"/>' +
      '<circle cx="100" cy="74" r="14" fill="#dfe5ea"/>' +
      '<circle cx="100" cy="74" r="14" fill="currentColor" opacity=".16"/>' +
      '<circle cx="100" cy="74" r="6" fill="#0b1017" opacity=".28"/>' +
      '<g fill="#0b1017" opacity=".24"><circle cx="100" cy="58" r="3"/><circle cx="116" cy="74" r="3"/><circle cx="100" cy="90" r="3"/><circle cx="84" cy="74" r="3"/></g>',
    pump: '<ellipse cx="100" cy="122" rx="42" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<circle cx="93" cy="72" r="36" fill="currentColor"/>' +
      '<circle cx="93" cy="72" r="36" fill="#0b1017" opacity=".08"/>' +
      '<circle cx="93" cy="72" r="16" fill="#e9eef3"/>' +
      '<circle cx="93" cy="72" r="16" fill="#0b1017" opacity=".12"/>' +
      '<circle cx="93" cy="72" r="6" fill="#8e99a4"/>' +
      '<path d="M124 56h24v34h-24z" fill="currentColor"/>' +
      '<path d="M124 56h24v34h-24z" fill="#0b1017" opacity=".12"/>' +
      '<ellipse cx="148" cy="73" rx="6" ry="17" fill="#8e99a4"/>' +
      '<g fill="#fff" opacity=".25"><circle cx="78" cy="56" r="4"/><circle cx="108" cy="56" r="4"/><circle cx="78" cy="88" r="4"/><circle cx="108" cy="88" r="4"/></g>',
    radiator: '<ellipse cx="100" cy="122" rx="60" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<rect x="38" y="32" width="124" height="84" rx="7" fill="currentColor"/>' +
      '<rect x="38" y="32" width="124" height="84" rx="7" fill="#0b1017" opacity=".07"/>' +
      '<rect x="50" y="42" width="100" height="64" rx="3" fill="#e4ebf1"/>' +
      '<path d="M58 42v64M66 42v64M74 42v64M82 42v64M90 42v64M98 42v64M106 42v64M114 42v64M122 42v64M130 42v64M138 42v64M142 42v64" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/>' +
      '<rect x="38" y="32" width="12" height="84" rx="5" fill="#0b1017" opacity=".14"/>' +
      '<rect x="150" y="32" width="12" height="84" rx="5" fill="#0b1017" opacity=".14"/>' +
      '<path d="M38 56H24v16" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<path d="M162 78h14v16" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<rect x="50" y="42" width="100" height="7" fill="#fff" opacity=".4"/>',
    thermostat: '<ellipse cx="100" cy="122" rx="36" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<circle cx="100" cy="64" r="33" fill="currentColor"/>' +
      '<circle cx="100" cy="64" r="33" fill="#0b1017" opacity=".08"/>' +
      '<circle cx="100" cy="64" r="24" fill="#e9eef3"/>' +
      '<circle cx="100" cy="64" r="24" fill="currentColor" opacity=".14"/>' +
      '<circle cx="100" cy="64" r="9" fill="#fff" opacity=".7"/>' +
      '<path d="M78 92h44" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M84 96l8 16 8-16 8 16 8-16" stroke="#8e99a4" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M70 44a33 33 0 0120-11" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none" stroke-linecap="round"/>',
    jug: '<ellipse cx="100" cy="122" rx="34" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<rect x="64" y="34" width="72" height="84" rx="12" fill="currentColor"/>' +
      '<rect x="64" y="34" width="72" height="84" rx="12" fill="#0b1017" opacity=".08"/>' +
      '<rect x="70" y="44" width="11" height="66" rx="5" fill="#fff" opacity=".2"/>' +
      '<path d="M136 48h9a11 11 0 010 22h-9" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<rect x="86" y="20" width="28" height="16" rx="5" fill="currentColor"/>' +
      '<rect x="86" y="20" width="28" height="16" rx="5" fill="#0b1017" opacity=".28"/>' +
      '<rect x="74" y="58" width="52" height="42" rx="6" fill="#fff" opacity=".94"/>' +
      '<rect x="82" y="66" width="36" height="6" rx="3" fill="currentColor" opacity=".75"/>' +
      '<rect x="82" y="78" width="28" height="5" rx="2.5" fill="currentColor" opacity=".35"/>' +
      '<rect x="82" y="88" width="32" height="5" rx="2.5" fill="currentColor" opacity=".35"/>',
    bottle: '<ellipse cx="100" cy="122" rx="33" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<rect x="90" y="34" width="20" height="16" rx="4" fill="currentColor"/>' +
      '<rect x="86" y="18" width="28" height="17" rx="6" fill="#3d4650"/>' +
      '<path d="M78 48h44l10 14v48a10 10 0 01-10 10H78a10 10 0 01-10-10V62z" fill="currentColor"/>' +
      '<path d="M78 48h44l10 14v48a10 10 0 01-10 10H78a10 10 0 01-10-10V62z" fill="#0b1017" opacity=".07"/>' +
      '<rect x="74" y="64" width="12" height="48" rx="5" fill="#fff" opacity=".2"/>' +
      '<rect x="76" y="62" width="48" height="36" rx="5" fill="#fff" opacity=".94"/>' +
      '<rect x="84" y="70" width="32" height="6" rx="3" fill="currentColor" opacity=".8"/>' +
      '<rect x="84" y="82" width="24" height="5" rx="2.5" fill="currentColor" opacity=".35"/>' +
      '<rect x="84" y="90" width="28" height="5" rx="2.5" fill="currentColor" opacity=".35"/>',
    shock: '<ellipse cx="100" cy="128" rx="30" ry="6" fill="#0b1017" opacity=".1"/>' +
      '<path d="M72 50c56 4 56 8 0 12 56 4 56 8 0 12 56 4 56 8 0 12 56 4 56 8 0 12" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M72 50c56 4 56 8 0 12 56 4 56 8 0 12 56 4 56 8 0 12 56 4 56 8 0 12" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="84" y="40" width="32" height="76" rx="10" fill="currentColor"/>' +
      '<rect x="84" y="40" width="32" height="76" rx="10" fill="#0b1017" opacity=".12"/>' +
      '<rect x="89" y="47" width="7" height="62" rx="3.5" fill="#fff" opacity=".22"/>' +
      '<rect x="95" y="14" width="10" height="30" rx="5" fill="#9aa4ae"/>' +
      '<rect x="88" y="14" width="24" height="7" rx="3.5" fill="#8e99a4"/>',
    link: '<ellipse cx="100" cy="118" rx="44" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<g transform="rotate(-24 100 76)">' +
      '<rect x="52" y="70" width="96" height="12" rx="6" fill="currentColor"/>' +
      '<rect x="52" y="70" width="96" height="12" rx="6" fill="#0b1017" opacity=".1"/>' +
      '<rect x="52" y="71" width="96" height="4" rx="2" fill="#fff" opacity=".25"/>' +
      '<circle cx="50" cy="76" r="15" fill="#8e99a4"/><circle cx="50" cy="76" r="9" fill="currentColor"/>' +
      '<circle cx="150" cy="76" r="15" fill="#8e99a4"/><circle cx="150" cy="76" r="9" fill="currentColor"/>' +
      '<rect x="45" y="50" width="10" height="14" rx="3" fill="#8e99a4"/>' +
      '<rect x="145" y="38" width="10" height="24" rx="3" fill="#8e99a4"/>' +
      '</g>',
    battery: '<ellipse cx="100" cy="120" rx="58" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<rect x="44" y="50" width="112" height="66" rx="8" fill="currentColor"/>' +
      '<rect x="44" y="50" width="112" height="66" rx="8" fill="#0b1017" opacity=".06"/>' +
      '<rect x="44" y="50" width="112" height="17" rx="8" fill="#0b1017" opacity=".2"/>' +
      '<rect x="60" y="40" width="20" height="12" rx="3" fill="#9aa4ae"/>' +
      '<rect x="120" y="40" width="20" height="12" rx="3" fill="#9aa4ae"/>' +
      '<rect x="64" y="43" width="12" height="5" rx="2.5" fill="#e9eef3"/>' +
      '<rect x="124" y="43" width="12" height="5" rx="2.5" fill="#e9eef3"/>' +
      '<rect x="60" y="76" width="80" height="30" rx="4" fill="#fff" opacity=".95"/>' +
      '<text x="100" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">12V · 60 Ah</text>' +
      '<rect x="50" y="58" width="8" height="52" rx="4" fill="#fff" opacity=".16"/>',
    bulb: '<ellipse cx="100" cy="126" rx="26" ry="6" fill="#0b1017" opacity=".1"/>' +
      '<path d="M100 22c-17 0-27 14-27 30 0 10 4 19 11 25v10h32V77c7-6 11-15 11-25 0-16-10-30-27-30z" fill="#eef4f9" stroke="currentColor" stroke-width="3"/>' +
      '<path d="M100 22c-17 0-27 14-27 30 0 10 4 19 11 25v10h32V77c7-6 11-15 11-25 0-16-10-30-27-30z" fill="#fff" opacity=".5"/>' +
      '<rect x="84" y="87" width="32" height="10" fill="#b9c3cc"/>' +
      '<rect x="88" y="97" width="24" height="17" rx="3" fill="#8e99a4"/>' +
      '<rect x="92" y="114" width="16" height="9" rx="2" fill="#5d6771"/>' +
      '<path d="M88 62l6 15h12l6-15" stroke="#ffb066" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    alternator: '<ellipse cx="100" cy="120" rx="52" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<circle cx="86" cy="76" r="36" fill="currentColor"/>' +
      '<circle cx="86" cy="76" r="36" fill="#0b1017" opacity=".08"/>' +
      '<path d="M60 64a32 32 0 0112-14M56 84a30 30 0 004 10" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="86" cy="76" r="17" fill="#e9eef3"/>' +
      '<circle cx="86" cy="76" r="17" fill="#0b1017" opacity=".1"/>' +
      '<circle cx="86" cy="76" r="6" fill="#8e99a4"/>' +
      '<rect x="112" y="58" width="46" height="40" rx="8" fill="currentColor"/>' +
      '<rect x="112" y="58" width="46" height="40" rx="8" fill="#0b1017" opacity=".12"/>' +
      '<circle cx="148" cy="90" r="7" fill="#8e99a4"/>' +
      '<circle cx="148" cy="90" r="3" fill="#5d6771"/>',
    clutch: '<ellipse cx="100" cy="122" rx="48" ry="8" fill="#0b1017" opacity=".1"/>' +
      '<circle cx="100" cy="74" r="46" fill="currentColor"/>' +
      '<circle cx="100" cy="74" r="46" fill="#0b1017" opacity=".08"/>' +
      '<circle cx="100" cy="74" r="33" fill="#dfe5ea"/>' +
      '<circle cx="100" cy="74" r="33" fill="currentColor" opacity=".12"/>' +
      '<g fill="currentColor" opacity=".75">' +
      '<circle cx="100" cy="49" r="6"/><circle cx="121" cy="60" r="6"/><circle cx="121" cy="88" r="6"/>' +
      '<circle cx="100" cy="99" r="6"/><circle cx="79" cy="88" r="6"/><circle cx="79" cy="60" r="6"/>' +
      '</g>' +
      '<circle cx="100" cy="74" r="15" fill="#8e99a4"/>' +
      '<circle cx="100" cy="74" r="7" fill="#414b55"/>' +
      '<g stroke="#414b55" stroke-width="3"><path d="M100 60v-6M100 94v-6M86 74h-6M120 74h-6"/></g>' +
      '<path d="M65 41a46 46 0 0117-10" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none" stroke-linecap="round"/>',
    cv: '<ellipse cx="100" cy="116" rx="54" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<g transform="rotate(-14 100 78)">' +
      '<rect x="18" y="71" width="56" height="14" rx="7" fill="#9aa4ae"/>' +
      '<rect x="18" y="71" width="56" height="5" rx="2.5" fill="#fff" opacity=".3"/>' +
      '<ellipse cx="80" cy="78" rx="6" ry="17" fill="currentColor"/>' +
      '<ellipse cx="90" cy="78" rx="6" ry="19" fill="currentColor"/>' +
      '<ellipse cx="100" cy="78" rx="6" ry="21" fill="currentColor"/>' +
      '<circle cx="124" cy="78" r="24" fill="#8e99a4"/>' +
      '<circle cx="124" cy="78" r="24" fill="#0b1017" opacity=".06"/>' +
      '<circle cx="124" cy="78" r="11" fill="#5d6771"/>' +
      '<rect x="143" y="71" width="17" height="14" rx="6" fill="#9aa4ae"/>' +
      '</g>',
    wiper: '<ellipse cx="100" cy="120" rx="56" ry="7" fill="#0b1017" opacity=".09"/>' +
      '<g transform="rotate(-10 100 76)">' +
      '<path d="M34 68c44-16 88-16 132 0" stroke="#2f3841" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<path d="M40 60c40-13 80-13 120 0" stroke="#5d6771" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<rect x="95" y="72" width="10" height="22" rx="4" fill="#5d6771"/>' +
      '<rect x="86" y="90" width="28" height="9" rx="4" fill="#8e99a4"/>' +
      '</g>' +
      '<g transform="rotate(8 100 88) translate(0 6)">' +
      '<path d="M44 84c36-12 72-12 108 0" stroke="#2f3841" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>' +
      '</g>',
    muffler: '<ellipse cx="100" cy="116" rx="52" ry="8" fill="#0b1017" opacity=".09"/>' +
      '<rect x="40" y="54" width="94" height="44" rx="22" fill="currentColor"/>' +
      '<rect x="40" y="54" width="94" height="44" rx="22" fill="#0b1017" opacity=".08"/>' +
      '<path d="M134 76h26" stroke="currentColor" stroke-width="11"/>' +
      '<path d="M40 76H22" stroke="#8e99a4" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M58 54V36" stroke="#8e99a4" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M52 36h12" stroke="#8e99a4" stroke-width="4" stroke-linecap="round"/>' +
      '<g stroke="#fff" opacity=".16" stroke-width="2"><path d="M62 54v44M80 54v44M98 54v44M116 54v44"/></g>' +
      '<rect x="46" y="60" width="84" height="6" rx="3" fill="#fff" opacity=".22"/>'
  };
  const CAT_FIG = { piston: 'spark', disc: 'disc', coil: 'shock', bolt: 'battery', filter: 'oilfilter', gear: 'pulley', oil: 'bottle', cool: 'radiator', car: 'wiper', exhaust: 'muffler' };
  function figOf(p) {
    const n = p.name.toLowerCase();
    if (n.indexOf('фильтр') >= 0) {
      if (n.indexOf('воздуш') >= 0) return 'airfilter';
      if (n.indexOf('салона') >= 0) return 'cabin';
      return 'oilfilter';
    }
    if (n.indexOf('колодки') >= 0) return 'pads';
    if (n.indexOf('диск тормозной') >= 0) return 'disc';
    if (n.indexOf('свеча') >= 0) return 'spark';
    if (n.indexOf('ремень') >= 0) return 'belt';
    if (n.indexOf('ролик') >= 0) return 'pulley';
    if (n.indexOf('насос') >= 0) return 'pump';
    if (n.indexOf('радиатор') >= 0) return 'radiator';
    if (n.indexOf('термостат') >= 0) return 'thermostat';
    if (n.indexOf('антифриз') >= 0) return 'jug';
    if (n.indexOf('масло') >= 0) return 'bottle';
    if (n.indexOf('амортизатор') >= 0) return 'shock';
    if (n.indexOf('стойка') >= 0) return 'link';
    if (n.indexOf('аккумулятор') >= 0) return 'battery';
    if (n.indexOf('лампы') >= 0) return 'bulb';
    if (n.indexOf('генератор') >= 0) return 'alternator';
    if (n.indexOf('сцепления') >= 0) return 'clutch';
    if (n.indexOf('шрус') >= 0) return 'cv';
    if (n.indexOf('щётки') >= 0) return 'wiper';
    if (n.indexOf('глушитель') >= 0) return 'muffler';
    return '';
  }
  function art(p) {
    const c = cat(p.cat);
    const plate = '<span class="art-brand">' + esc(p.brand) + '</span>';
    if (p.img) {
      return '<div class="art art--photo" data-cat="' + p.cat + '">' +
        '<img class="art-photo" src="' + esc(p.img) + '" alt="' + esc(p.name + ' ' + p.brand) + '" loading="lazy" decoding="async">' +
        plate + '</div>';
    }
    const fig = FIG[p.fig || figOf(p)] || FIG[CAT_FIG[c.icon]] || FIG.oilfilter;
    return '<div class="art" data-cat="' + p.cat + '">' +
      '<svg class="art-svg" viewBox="0 0 200 150" aria-hidden="true">' + fig + '</svg>' +
      plate + '</div>';
  }
  const stock = p => p.stock > 0
    ? '<div class="stock stock--in">' + icon('check') + 'В наличии · ' + p.stock + ' ' + esc(p.unit) + '</div>'
    : '<div class="stock stock--out">' + icon('clock') + 'Под заказ · 2–4 дня</div>';

  function card(p) {
    const fav = S().isFav(p.id), off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const href = link('product', { id: p.id });
    const rating = (4.5 + (p.id % 5) / 10).toFixed(1), reviews = 12 + (p.id * 7) % 40;
    return '<article class="card" data-reveal>' +
      '<a class="card-media" href="' + href + '" tabindex="-1" aria-hidden="true">' + art(p) +
      '<span class="card-tags">' + (p.tag === 'hit' ? '<i class="pill pill--hit">Хит</i>' : '') +
      (p.tag === 'new' ? '<i class="pill pill--new">Новинка</i>' : '') +
      (off ? '<i class="pill pill--sale">−' + off + '%</i>' : '') + '</span></a>' +
      '<button class="fav' + (fav ? ' is-fav' : '') + '" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="В избранное">' + icon('heart') + '</button>' +
      '<div class="card-body"><div class="card-meta">' + esc(p.brand) + ' · ' + esc(p.unit) + '</div>' +
      '<a class="card-title" href="' + href + '">' + esc(p.name) + '</a>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
      '<span class="card-rate" title="Средняя оценка">' + icon('star') + rating + ' · ' + reviews + '</span>' +
      '<span class="card-art mono">арт. ' + esc(p.art) + '</span></div>' + stock(p) +
      '<div class="card-foot"><div class="price">' + money(p.price) + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '</div>' +
      '<button class="btn btn--primary card-buy" data-add="' + p.id + '">' + icon('cart') + '<span>В корзину</span></button></div></div></article>';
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