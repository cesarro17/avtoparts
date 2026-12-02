/* Данные по структуре БД AutoPartsStore:
   categories=Категории, cars=Автомобили, suppliers=Поставщики, products=Товары,
   bundles — сопутствующие позиции (аналитика по Состав_продажи) */
window.AP = window.AP || {};
AP.data = {
  categories: [
    { id: 1, name: 'Двигатель', icon: 'piston' },
    { id: 2, name: 'Тормозная система', icon: 'disc' },
    { id: 3, name: 'Подвеска и рулевое', icon: 'coil' },
    { id: 4, name: 'Электрика и свет', icon: 'bolt' },
    { id: 5, name: 'Фильтры', icon: 'filter' },
    { id: 6, name: 'Трансмиссия', icon: 'gear' },
    { id: 7, name: 'Масла и жидкости', icon: 'oil' },
    { id: 8, name: 'Охлаждение', icon: 'cool' },
    { id: 9, name: 'Кузов и оптика', icon: 'car' },
    { id: 10, name: 'Выхлопная система', icon: 'exhaust' }
  ],
  cars: [
    { id: 1, brand: 'LADA', model: 'Vesta', year: '2015–2022', mod: '1.6 (21129)' },
    { id: 2, brand: 'LADA', model: 'Granta', year: '2011–2024', mod: '1.6 (11186)' },
    { id: 3, brand: 'Kia', model: 'Rio III', year: '2011–2017', mod: '1.6 G4FC' },
    { id: 4, brand: 'Hyundai', model: 'Solaris', year: '2011–2016', mod: '1.6 G4FC' },
    { id: 5, brand: 'Volkswagen', model: 'Polo Sedan', year: '2010–2020', mod: '1.6 CFNA' },
    { id: 6, brand: 'Toyota', model: 'Camry XV50', year: '2011–2018', mod: '2.5 2AR-FE' },
    { id: 7, brand: 'Renault', model: 'Logan II', year: '2014–2022', mod: '1.6 K4M' },
    { id: 8, brand: 'Skoda', model: 'Octavia A7', year: '2013–2020', mod: '1.6 CWVA' },
    { id: 9, brand: 'Chevrolet', model: 'Niva', year: '2002–2020', mod: '1.7 ВАЗ-2123' },
    { id: 10, brand: 'Ford', model: 'Focus III', year: '2011–2019', mod: '1.6 Duratec' }
  ],
  suppliers: [
    { id: 1, name: 'ООО «АвтоПартнёр»', inn: '3445123456', phone: '+7 (8442) 50-10-21', address: 'Волгоград, ул. Землячки, 19д', days: 1 },
    { id: 2, name: 'ООО «ТехноТрейд»', inn: '3446234567', phone: '+7 (8442) 50-10-22', address: 'Волгоград, пр. Ленина, 56', days: 2 },
    { id: 3, name: 'АО «МоторКомплект»', inn: '3447345678', phone: '+7 (8442) 50-10-23', address: 'Волжский, ул. Мира, 12', days: 3 },
    { id: 4, name: 'ООО «ВолгаАвтоСнаб»', inn: '3448456789', phone: '+7 (8442) 50-10-24', address: 'Волгоград, ул. Ерёменко, 116д', days: 2 },
    { id: 5, name: 'ООО «Деталь-Опт»', inn: '3449567890', phone: '+7 (8442) 50-10-25', address: 'Волгоград, ш. Авиаторов, 8', days: 4 }
  ],
  products: [
    { id: 1, img: 'assets/img/products/p1.jpg', name: 'Фильтр масляный', art: 'W 914/2', brand: 'MANN-FILTER', price: 549, stock: 42, cat: 5, car: 5, sup: 1, unit: 'шт', tag: 'hit', desc: 'Фильтр тонкой очистки для двигателей 1.6 MPI. Ресурс — 10 000 км, антидренажный клапан.' },
    { id: 2, img: 'assets/img/products/p2.jpg', name: 'Фильтр воздушный', art: 'C 3013', brand: 'MANN-FILTER', price: 1190, stock: 18, cat: 5, car: 5, sup: 1, unit: 'шт', desc: 'Стабилизирует работу двигателя и снижает расход топлива при пыльной нагрузке.' },
    { id: 3, img: 'assets/img/products/p3.jpg', name: 'Фильтр салона угольный', art: 'K 1313A', brand: 'Filtron', price: 890, old: 1090, stock: 26, cat: 5, car: 3, sup: 2, unit: 'шт', tag: 'hit', desc: 'Угольный слой задерживает пыльцу, сажу и запахи выхлопа.' },
    { id: 4, img: 'assets/img/products/p4.jpg', name: 'Фильтр масляный', art: 'OE 648/1', brand: 'Filtron', price: 390, stock: 55, cat: 5, car: 1, sup: 2, unit: 'шт', desc: 'Для двигателей ВАЗ 21129/21179. Резьба M20×1,5.' },
    { id: 5, img: 'assets/img/products/p5.jpg', name: 'Колодки тормозные передние', art: 'GDB1550', brand: 'TRW', price: 3250, stock: 12, cat: 2, car: 5, sup: 1, unit: 'компл', tag: 'hit', desc: 'Дисковые колодки передней оси, датчик износа и противоскрипные пластины в комплекте.' },
    { id: 6, img: 'assets/img/products/p6.jpg', name: 'Колодки тормозные передние', art: 'P 30 035', brand: 'Brembo', price: 4190, stock: 8, cat: 2, car: 6, sup: 3, unit: 'компл', desc: 'Стабильное торможение без перегрева, минимальное пыление дисков.' },
    { id: 7, img: 'assets/img/products/p7.jpg', name: 'Диск тормозной вентилируемый', art: '0 986 479 176', brand: 'Bosch', price: 3780, stock: 10, cat: 2, car: 3, sup: 1, unit: 'шт', desc: 'Передний вентилируемый диск с антикоррозийным покрытием ступичной части.' },
    { id: 8, img: 'assets/img/products/p8.jpg', name: 'Колодки тормозные задние', art: 'FDB1639', brand: 'Ferodo', price: 2640, stock: 6, cat: 2, car: 10, sup: 3, unit: 'компл', desc: 'Задние дисковые колодки, сертификация ECE R90.' },
    { id: 9, img: 'assets/img/products/p9.jpg', name: 'Свеча зажигания', art: '6619', brand: 'NGK', price: 520, stock: 64, cat: 1, car: 3, sup: 2, unit: 'шт', tag: 'hit', desc: 'LFR6B-11, никелевый электрод, зазор 1.1 мм, стабильный холодный пуск.' },
    { id: 10, img: 'assets/img/products/p10.jpg', name: 'Свеча зажигания', art: 'K20PR-U11', brand: 'Denso', price: 430, stock: 48, cat: 1, car: 6, sup: 2, unit: 'шт', desc: 'Свеча с резистором, подавляет помехи бортовой электронике.' },
    { id: 11, img: 'assets/img/products/p11.jpg', name: 'Ремень ГРМ', art: '5603XS', brand: 'Gates', price: 2190, stock: 9, cat: 1, car: 7, sup: 1, unit: 'шт', desc: 'HNBR-композит, ресурс 90 000 км. Меняется вместе с роликом.' },
    { id: 12, img: 'assets/img/products/p12.jpg', name: 'Ролик натяжной ремня ГРМ', art: '531 0774 10', brand: 'INA', price: 3450, stock: 5, cat: 1, car: 7, sup: 3, unit: 'шт', desc: 'Натяжной ролик в сборе с закрытым подшипником.' },
    { id: 13, img: 'assets/img/products/p13.jpg', name: 'Насос охлаждающей жидкости', art: 'P499', brand: 'Hepu', price: 4380, stock: 4, cat: 8, car: 8, sup: 3, unit: 'шт', desc: 'Помпа с металлической крыльчаткой и усиленным подшипником.' },
    { id: 14, img: 'assets/img/products/p14.jpg', name: 'Радиатор охлаждения', art: 'LRc 0127', brand: 'Luzar', price: 6990, old: 7900, stock: 3, cat: 8, car: 2, sup: 4, unit: 'шт', desc: 'Паяный алюминиевый радиатор с пластиковыми бачками.' },
    { id: 15, img: 'assets/img/products/p15.jpg', name: 'Термостат', art: 'TM 15 87', brand: 'Mahle', price: 1690, stock: 11, cat: 8, car: 10, sup: 3, unit: 'шт', desc: 'Температура открытия 87 °C, уплотнение в комплекте.' },
    { id: 16, img: 'assets/img/products/p16.jpg', name: 'Антифриз G12 карбоксилатный', art: 'FELIX G12 5', brand: 'Felix', price: 1290, stock: 30, cat: 7, car: 1, sup: 4, unit: '5 кг', tag: 'hit', desc: 'Готовый состав −40 °C, ресурс до 5 лет, не содержит силикатов.' },
    { id: 17, img: 'assets/img/products/p17.jpg', name: 'Моторное масло 5W-30 LL', art: 'EDGE 5W30 4L', brand: 'Castrol', price: 4690, stock: 22, cat: 7, car: 5, sup: 4, unit: '4 л', tag: 'hit', desc: 'Titanium FST, допуски VW 504.00 / 507.00, для удлинённых интервалов.' },
    { id: 18, img: 'assets/img/products/p18.jpg', name: 'Моторное масло 5W-40', art: 'GENESIS ARM 4L', brand: 'Lukoil', price: 2590, old: 2890, stock: 35, cat: 7, car: 1, sup: 4, unit: '4 л', desc: 'Полная синтетика API SN/CF, ACEA A3/B4.' },
    { id: 19, img: 'assets/img/products/p19.jpg', name: 'Амортизатор передний Excel-G', art: '339700', brand: 'KYB', price: 6250, stock: 7, cat: 3, car: 3, sup: 1, unit: 'шт', tag: 'hit', desc: 'Газомасляный двухтрубный амортизатор передней стойки.' },
    { id: 20, img: 'assets/img/products/p20.jpg', name: 'Амортизатор задний', art: '349036', brand: 'KYB', price: 4190, stock: 9, cat: 3, car: 4, sup: 1, unit: 'шт', desc: 'Задний газомасляный амортизатор, восстанавливает заводскую управляемость.' },
    { id: 21, img: 'assets/img/products/p21.jpg', name: 'Стойка стабилизатора', art: '37118 01', brand: 'Lemforder', price: 1890, stock: 14, cat: 3, car: 10, sup: 3, unit: 'шт', desc: 'Стойка переднего стабилизатора с шарнирами и защитными пыльниками.' },
    { id: 22, img: 'assets/img/products/p22.jpg', name: 'Аккумулятор S4 60 Ач', art: '0 092 S40 050', brand: 'Bosch', price: 8490, old: 9200, stock: 6, cat: 4, car: 5, sup: 5, unit: 'шт', tag: 'hit', desc: '60 Ач, пусковой ток 540 А, необслуживаемый, гарантия 24 месяца.' },
    { id: 23, img: 'assets/img/products/p23.jpg', name: 'Лампы H4 Night Breaker', art: '64193NBL', brand: 'Osram', price: 1690, stock: 20, cat: 4, car: 2, sup: 5, unit: '2 шт', tag: 'new', desc: '+150% яркости и до 150 м дальности, комплект из двух ламп.' },
    { id: 24, img: 'assets/img/products/p24.jpg', name: 'Генератор 90А', art: '439564', brand: 'Valeo', price: 18900, stock: 0, cat: 4, car: 4, sup: 5, unit: 'шт', desc: 'Генератор в сборе со шкивом обгона и регулятором напряжения.' },
    { id: 25, img: 'assets/img/products/p25.jpg', name: 'Комплект сцепления', art: '624 3344 00', brand: 'LuK', price: 12400, stock: 3, cat: 6, car: 1, sup: 3, unit: 'компл', desc: 'Ведомый диск, корзина и выжимной подшипник в одном комплекте.' },
    { id: 26, img: 'assets/img/products/p26.jpg', name: 'ШРУС наружный', art: '172222', brand: 'Febi', price: 3290, stock: 8, cat: 6, car: 2, sup: 3, unit: 'шт', desc: 'Шарнир равных угловых скоростей с пыльником, хомутами и смазкой.' },
    { id: 27, img: 'assets/img/products/p27.jpg', name: 'Щётки стеклоочистителя', art: 'AR604S', brand: 'Bosch', price: 2190, stock: 19, cat: 9, car: 6, sup: 5, unit: 'компл', tag: 'hit', desc: 'Бескаркасные Aerotwin 600 + 400 мм, графитовое покрытие ленты.' },
    { id: 28, img: 'assets/img/products/p28.jpg', name: 'Глушитель задний', art: '285-119', brand: 'Bosal', price: 5690, stock: 0, cat: 10, car: 9, sup: 5, unit: 'шт', desc: 'Задняя часть выпускной системы, алюмоцинковое покрытие корпуса.' }
  ],
  bundles: { 1: [2, 17], 5: [7], 9: [10, 1], 11: [12], 17: [1, 16], 19: [20, 21], 22: [23], 25: [26] }
};