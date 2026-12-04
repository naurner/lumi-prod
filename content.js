// Всё, что меняется на сайте LUMI Prod, — здесь. Вёрстку трогать не нужно.
//
// Фото: положите файл в img/work/ и впишите путь в поле img.
// Видео: впишите ссылку на YouTube в videos[].video — пока все пустые, блок скрыт.
// price: число — показывается «от N сом», пустое — «по запросу».

window.PROD = {
  // Тот же Apps Script, что у lumi.kg: заявка падает в таблицу «Заказы» как «Лид».
  crmEndpoint: "https://script.google.com/macros/s/AKfycbxEZ_8-ZBKac8qP_VOsMUOUrPJckz_XoFqLyeMcV9Kn9y44nbe0RF9TI4aaQPey8UDj/exec",

  contacts: {
    whatsapp: "996506707767",
    instagram: "lumi.vinetka",
    phoneDisplay: "+996 506 707 767",
    email: "lumiprod2026@gmail.com",
    city: "Бишкек",
  },
  // Сайт выпускных альбомов — ссылка в шапке и подвале.
  vinetkaSite: "https://lumi.kg/",

  currency: "сом",

  hero: [
    { img: "img/work/ev-dance.jpg", label: "Танцы на вечеринке" },
    { img: "img/work/food-burger.jpg", label: "Съёмка бургера для меню" },
    { img: "img/work/st-cream.jpg", label: "Рекламная съёмка косметики" },
  ],

  advantages: [
    { title: "8+ лет в съёмке", text: "Снимаем мероприятия, рекламу, еду и интерьеры для бизнеса Бишкека." },
    { title: "Фото, видео, дрон", text: "Одна команда закрывает всю съёмку — не нужно искать трёх подрядчиков." },
    { title: "Быстро", text: "Готовые фото и видео с мероприятия — в течение недели." },
    { title: "По договору", text: "Сроки, объём и цена зафиксированы до съёмки." },
  ],

  // Направления — как в портфолио baijanovphoto.com. id попадает в заявку в CRM.
  services: [
    { id: "events", title: "Мероприятия", text: "Дни рождения, корпоративы, свадьбы, презентации. Счастливые моменты — профессионалам.", price: 3500, unit: "за час", img: "img/work/ev-party-group.jpg" },
    { id: "studio", title: "Студийная и рекламная", text: "Портреты, рекламные кадры с моделями и продуктом, контент для соцсетей бренда.", price: null, img: "img/work/st-window.jpg" },
    { id: "food", title: "Food-съёмка", text: "Вкусные фото для меню и соцсетей ресторана — залог успеха заведения.", price: null, img: "img/work/food-pour.jpg" },
    { id: "product", title: "Предметная съёмка", text: "Бутылки, упаковка, аксессуары — для брендов, каталогов и рекламы.", price: null, img: "img/work/prod-whisky.jpg" },
    { id: "marketplace", title: "Для маркетплейсов", text: "Информативные и продающие фото товара — на модели и на чистом фоне.", price: null, img: "img/work/mp-grey.jpg" },
    { id: "interior", title: "Интерьеры", text: "Отели и квартиры — фото, готовые для Booking и Airbnb. Аэросъёмка по запросу.", price: null, img: "img/work/int-lounge.jpg" },
    { id: "video", title: "Видеосъёмка", text: "Репортажные ролики, полная запись мероприятия, контент для Reels.", price: 4500, unit: "за час", img: "img/work/ev-speaker.jpg" },
    { id: "drone", title: "Съёмка с дрона", text: "Фото и видео с высоты: здание, площадка, общий кадр всех гостей.", price: 4500, unit: "за час", img: "img/work/int-hotel.jpg" },
    // Карточка-ссылка: ведёт на сайт виньеток, в форму заявки не попадает.
    { id: "albums", title: "Выпускные альбомы", text: "Школьные и вузовские альбомы и виньетки под ключ: съёмка, дизайн и печать. Цены, шаблоны и калькулятор — на отдельном сайте.", price: null, img: "img/work/alb-books.jpg", href: "https://lumi.kg/", linkText: "Перейти на lumi.kg ↗" },
  ],

  // Команда — блок «О нас». img пустой — карточка без фото.
  about: {
    title: "Фотограф Эльдияр Байжанов и команда",
    text: "Снимаем больше 8 лет. Эльдияр — резидент фотопортала kipyat.com. Вместе с командой фотографов и видеографов берём на себя съёмку любого масштаба: от предметки в студии до корпоратива на сотни гостей.",
    team: [
      { name: "Эльдияр Байжанов", role: "Фотограф, руководитель LUMI" },
      { name: "Илья Орлов", role: "Фотограф" },
    ],
  },

  // Портфолио. cat — для фильтра: events | studio | food | product | marketplace | interior
  categories: [
    { id: "all", name: "Все" },
    { id: "events", name: "Мероприятия" },
    { id: "studio", name: "Студия и реклама" },
    { id: "food", name: "Еда" },
    { id: "product", name: "Предметка" },
    { id: "marketplace", name: "Маркетплейсы" },
    { id: "interior", name: "Интерьеры" },
  ],
  portfolio: [
    { cat: "events", img: "img/work/ev-dance.jpg", label: "Вечеринка" },
    { cat: "food", img: "img/work/food-burger.jpg", label: "Бургер для меню" },
    { cat: "studio", img: "img/work/st-dancer.jpg", label: "Студийный портрет" },
    { cat: "interior", img: "img/work/int-restaurant.jpg", label: "Ресторан" },
    { cat: "events", img: "img/work/ev-fun.jpg", label: "День рождения" },
    { cat: "product", img: "img/work/prod-singleton.jpg", label: "Виски — реклама" },
    { cat: "events", img: "img/work/ev-table.jpg", label: "Детали банкета" },
    { cat: "studio", img: "img/work/st-cream.jpg", label: "Реклама косметики" },
    { cat: "food", img: "img/work/food-cocktail.jpg", label: "Коктейль" },
    { cat: "events", img: "img/work/ev-baby.jpg", label: "Первый день рождения" },
    { cat: "interior", img: "img/work/int-living.jpg", label: "Апартаменты" },
    { cat: "events", img: "img/work/ev-kpmg.jpg", label: "Корпоратив" },
    { cat: "product", img: "img/work/prod-wine.jpg", label: "Вино на баре" },
    { cat: "studio", img: "img/work/st-reader.jpg", label: "Деловой портрет" },
    { cat: "marketplace", img: "img/work/mp-grey.jpg", label: "Одежда на модели" },
    { cat: "food", img: "img/work/food-rolls.jpg", label: "Роллы" },
    { cat: "events", img: "img/work/ev-couple.jpg", label: "Love story" },
    { cat: "interior", img: "img/work/int-lounge.jpg", label: "Лаунж-зона" },
    { cat: "events", img: "img/work/ev-speaker.jpg", label: "Презентация" },
    { cat: "food", img: "img/work/food-coffee.jpg", label: "Холодный кофе" },
    { cat: "product", img: "img/work/prod-menus.jpg", label: "Меню из дерева" },
    { cat: "studio", img: "img/work/st-man-bw.jpg", label: "Чёрно-белый портрет" },
    { cat: "events", img: "img/work/ev-decor.jpg", label: "Фотозона" },
    { cat: "food", img: "img/work/food-steak.jpg", label: "Стейк" },
    { cat: "interior", img: "img/work/int-hall.jpg", label: "Зал ресторана" },
    { cat: "events", img: "img/work/ev-dinner.jpg", label: "Ужин" },
    { cat: "product", img: "img/work/prod-glass.jpg", label: "Напиток на белом" },
    { cat: "studio", img: "img/work/st-jar.jpg", label: "Бьюти-съёмка" },
    { cat: "marketplace", img: "img/work/mp-black.jpg", label: "Карточка товара" },
    { cat: "events", img: "img/work/ev-cake.jpg", label: "Торт" },
    { cat: "food", img: "img/work/food-salt.jpg", label: "Динамика на кухне" },
    { cat: "interior", img: "img/work/int-room.jpg", label: "Гостиная" },
    { cat: "events", img: "img/work/ev-wedding-sign.jpg", label: "Свадьба" },
    { cat: "events", img: "img/work/ev-friends.jpg", label: "Гости вечера" },
    { cat: "marketplace", img: "img/work/mp-back.jpg", label: "Вид со спины" },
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
