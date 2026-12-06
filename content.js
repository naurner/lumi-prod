// Всё, что меняется на сайте LUMI Prod, — здесь. Вёрстку трогать не нужно.
//
// Фото: в img/work/ лежат большие .webp (1600px), в img/work/s/ — маленькие (720px) с тем же именем.
// Новое фото: положите обе версии и впишите путь к большой в поле img.
// Английская версия сайта — en/content.js: текст меняйте в обоих файлах.
// Видео: впишите ссылку на YouTube в videos[].video — пока все пустые, блок скрыт.
// price: число — показывается «от N сом», пустое — «по запросу».

window.PROD = {
  // Тот же Apps Script, что у lumi.kg: заявка падает в таблицу «Заказы» как «Лид».
  crmEndpoint: "https://script.google.com/macros/s/AKfycbxEZ_8-ZBKac8qP_VOsMUOUrPJckz_XoFqLyeMcV9Kn9y44nbe0RF9TI4aaQPey8UDj/exec",

  contacts: {
    whatsapp: "996506707767",
    // Telegram: username без @ или номер с плюсом (t.me/+996… открывает чат, если номер не скрыт в настройках Telegram).
    telegram: "+996506707767",
    instagram: "lumi.vinetka",
    phoneDisplay: "+996 506 707 767",
    email: "lumiprod2026@gmail.com",
    city: "Бишкек",
  },
  // Аналитика: ID Google Analytics (G-XXXXXXX).
  // Пусто — счётчик не подключается. Цели: lead, whatsapp, telegram, phone, to_vinetka.
  analytics: { googleAnalytics: "G-31GVLLRGG0" },

  // Сайт выпускных альбомов — ссылка в шапке и подвале.
  vinetkaSite: "https://lumi.kg/",

  currency: "сом",

  hero: [
    { img: "img/work/ev-dance.webp", label: "Танцы на вечеринке" },
    { img: "img/work/food-burger.webp", label: "Съёмка бургера для меню" },
    { img: "img/work/st-cream.webp", label: "Рекламная съёмка косметики" },
  ],

  advantages: [
    { title: "8+ лет в съёмке", text: "Снимаем мероприятия, рекламу, еду и интерьеры для бизнеса Бишкека." },
    { title: "Фото, видео, дрон", text: "Одна команда закрывает всю съёмку — не нужно искать трёх подрядчиков." },
    { title: "Быстро", text: "Готовые фото и видео с мероприятия — в течение недели." },
    { title: "По договору", text: "Сроки, объём и цена зафиксированы до съёмки." },
  ],

  // Направления — как в портфолио baijanovphoto.com. id попадает в заявку в CRM.
  services: [
    { id: "events", title: "Мероприятия", text: "Дни рождения, корпоративы, свадьбы, презентации. Счастливые моменты — профессионалам.", price: 3500, unit: "за час", img: "img/work/ev-party-group.webp", collection: "https://baijanovphoto.com/events" },
    { id: "studio", title: "Студийная и рекламная", text: "Портреты, рекламные кадры с моделями и продуктом, контент для соцсетей бренда.", price: null, img: "img/work/st-window.webp", collection: "https://baijanovphoto.com/studio" },
    { id: "food", title: "Food-съёмка", text: "Вкусные фото для меню и соцсетей ресторана — залог успеха заведения.", price: null, img: "img/work/food-pour.webp", collection: "https://baijanovphoto.com/Food" },
    { id: "product", title: "Предметная съёмка", text: "Бутылки, упаковка, аксессуары — для брендов, каталогов и рекламы.", price: null, img: "img/work/prod-whisky.webp", collection: "https://baijanovphoto.com/predmetnye" },
    { id: "marketplace", title: "Для маркетплейсов", text: "Информативные и продающие фото товара — на модели и на чистом фоне.", price: null, img: "img/work/mp-grey.webp", collection: "https://baijanovphoto.com/marketplace" },
    { id: "interior", title: "Интерьеры", text: "Отели и квартиры — фото, готовые для Booking и Airbnb. Аэросъёмка по запросу.", price: null, img: "img/work/int-lounge.webp", collection: "https://baijanovphoto.com/interernye-airbnb-booking-" },
    { id: "video", title: "Видеосъёмка", text: "Репортажные ролики, полная запись мероприятия, контент для Reels.", price: 4500, unit: "за час", img: "img/work/ev-speaker.webp" },
    { id: "drone", title: "Съёмка с дрона", text: "Фото и видео с высоты: здание, площадка, общий кадр всех гостей.", price: 4500, unit: "за час", img: "img/work/int-hotel.webp" },
    // Карточка-ссылка: ведёт на сайт виньеток, в форму заявки не попадает.
    { id: "albums", title: "Выпускные альбомы", text: "Школьные и вузовские альбомы и виньетки под ключ: съёмка, дизайн и печать. Цены, шаблоны и калькулятор — на отдельном сайте.", price: null, img: "img/work/alb-books.webp", href: "https://lumi.kg/", linkText: "Перейти на lumi.kg ↗" },
  ],

  // Блок «О нас». team — список людей (имя, роль); пустой — список не показывается.
  about: {
    title: "Команда LUMI Prod",
    text: "Снимаем больше 8 лет. Команда фотографов и видеографов LUMI берёт на себя съёмку любого масштаба: от предметки в студии до корпоратива на сотни гостей.",
    team: [],
  },

  // Портфолио. cat — для фильтра: events | studio | food | product | marketplace | interior
  categories: [
    { id: "all", name: "Все", collection: "https://baijanovphoto.com/" },
    { id: "events", name: "Мероприятия", collection: "https://baijanovphoto.com/events" },
    { id: "studio", name: "Студия и реклама", collection: "https://baijanovphoto.com/studio" },
    { id: "food", name: "Еда", collection: "https://baijanovphoto.com/Food" },
    { id: "product", name: "Предметка", collection: "https://baijanovphoto.com/predmetnye" },
    { id: "marketplace", name: "Маркетплейсы", collection: "https://baijanovphoto.com/marketplace" },
    { id: "interior", name: "Интерьеры", collection: "https://baijanovphoto.com/interernye-airbnb-booking-" },
  ],
  portfolio: [
    { cat: "events", img: "img/work/ev-dance.webp", label: "Вечеринка" },
    { cat: "food", img: "img/work/food-burger.webp", label: "Бургер для меню" },
    { cat: "studio", img: "img/work/st-dancer.webp", label: "Студийный портрет" },
    { cat: "interior", img: "img/work/int-restaurant.webp", label: "Ресторан" },
    { cat: "events", img: "img/work/ev-fun.webp", label: "День рождения" },
    { cat: "product", img: "img/work/prod-singleton.webp", label: "Виски — реклама" },
    { cat: "events", img: "img/work/ev-table.webp", label: "Детали банкета" },
    { cat: "studio", img: "img/work/st-cream.webp", label: "Реклама косметики" },
    { cat: "food", img: "img/work/food-cocktail.webp", label: "Коктейль" },
    { cat: "events", img: "img/work/ev-baby.webp", label: "Первый день рождения" },
    { cat: "interior", img: "img/work/int-living.webp", label: "Апартаменты" },
    { cat: "events", img: "img/work/ev-kpmg.webp", label: "Корпоратив" },
    { cat: "product", img: "img/work/prod-wine.webp", label: "Вино на баре" },
    { cat: "studio", img: "img/work/st-reader.webp", label: "Деловой портрет" },
    { cat: "marketplace", img: "img/work/mp-grey.webp", label: "Одежда на модели" },
    { cat: "food", img: "img/work/food-rolls.webp", label: "Роллы" },
    { cat: "events", img: "img/work/ev-couple.webp", label: "Love story" },
    { cat: "interior", img: "img/work/int-lounge.webp", label: "Лаунж-зона" },
    { cat: "events", img: "img/work/ev-speaker.webp", label: "Презентация" },
    { cat: "food", img: "img/work/food-coffee.webp", label: "Холодный кофе" },
    { cat: "product", img: "img/work/prod-menus.webp", label: "Меню из дерева" },
    { cat: "studio", img: "img/work/st-man-bw.webp", label: "Чёрно-белый портрет" },
    { cat: "events", img: "img/work/ev-decor.webp", label: "Фотозона" },
    { cat: "food", img: "img/work/food-steak.webp", label: "Стейк" },
    { cat: "interior", img: "img/work/int-hall.webp", label: "Зал ресторана" },
    { cat: "events", img: "img/work/ev-dinner.webp", label: "Ужин" },
    { cat: "product", img: "img/work/prod-glass.webp", label: "Напиток на белом" },
    { cat: "studio", img: "img/work/st-jar.webp", label: "Бьюти-съёмка" },
    { cat: "marketplace", img: "img/work/mp-black.webp", label: "Карточка товара" },
    { cat: "events", img: "img/work/ev-cake.webp", label: "Торт" },
    { cat: "food", img: "img/work/food-salt.webp", label: "Динамика на кухне" },
    { cat: "interior", img: "img/work/int-room.webp", label: "Гостиная" },
    { cat: "events", img: "img/work/ev-wedding-sign.webp", label: "Свадьба" },
    { cat: "events", img: "img/work/ev-friends.webp", label: "Гости вечера" },
    { cat: "marketplace", img: "img/work/mp-back.webp", label: "Вид со спины" },
  ],

  // Цены. Меняйте здесь — на сайте обновится само.
  prices: [
    { title: "Фотограф", price: 3500, unit: "за час", text: "Репортаж, портреты гостей, детали." },
    { title: "Видеограф", price: 4500, unit: "за час", text: "Ролик-репортаж с музыкой и лучшими моментами." },
    { title: "Съёмка с дрона", price: 4500, unit: "за час", text: "Фото и видео с высоты — к фотографу или видеографу." },
    { title: "Запись всего мероприятия", price: 15000, unit: "отдельный оператор", text: "Без остановки, от начала до конца — дополнительно к видеографу." },
    { title: "Фотограф на вечер", price: 19000, unit: "с 18:00 до 23:00", text: "Весь вечер: встреча, торжественная часть, банкет, танцы." },
    { title: "Видеограф на вечер", price: 25000, unit: "с 18:00 до 23:00, 1 камера", text: "Видео со всего вечера одной камерой." },
  ],
  pricesNote: "Студийная и рекламная, food, предметная съёмка, маркетплейсы и интерьеры — считаем под задачу: количество кадров, локация, реквизит. Ответим с ценой в тот же день.",

  // Видео. Пока ни у одного нет ссылки — блок скрыт.
  videos: [
    { title: "Шоурил LUMI Prod", video: "" },
  ],

  steps: [
    { title: "Заявка", text: "Оставляете заявку на сайте или пишете в WhatsApp. Перезваниваем в течение дня." },
    { title: "Бриф", text: "Обсуждаем задачу, дату, локацию и стиль. Фиксируем цену и сроки в договоре." },
    { title: "Съёмка", text: "Приезжаем заранее, ставим свет и снимаем — вы занимаетесь гостями или делом." },
    { title: "Готовые материалы", text: "Отбор и обработка — в течение недели. Отдаём ссылкой на онлайн-галерею." },
  ],

  faq: [
    { q: "Когда будут готовы фото и видео?", a: "В течение одной недели после съёмки." },
    { q: "Сколько фото мы получим?", a: "Зависит от длительности и формата. Ориентир назовём при заявке, а для студийной и предметной съёмки количество кадров фиксируем заранее." },
    { q: "Как передаёте материалы?", a: "Ссылкой на онлайн-галерею: можно смотреть, скачивать целиком и делиться с гостями." },
    { q: "Как проходит оплата?", a: "Предоплата закрепляет за вами дату, условия фиксируем в договоре. Наличными или переводом." },
    { q: "Можно снять интерьер с воздуха?", a: "Да, аэросъёмка дроном — по запросу. Подготовим фото под требования Booking и Airbnb." },
    { q: "Работаете за городом?", a: "Да. Выезд за пределы Бишкека посчитаем отдельно при заявке." },
    { q: "Можно заказать фото и видео вместе?", a: "Да, и это удобнее: фотограф и видеограф из одной команды не мешают друг другу в кадре." },
  ],
};
