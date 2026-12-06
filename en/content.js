// English version of the LUMI Prod site. Same structure as ../content.js — keep the two in sync.
// Photos and contacts are shared; only the text is translated.

window.PROD = {
  crmEndpoint: "https://script.google.com/macros/s/AKfycbxEZ_8-ZBKac8qP_VOsMUOUrPJckz_XoFqLyeMcV9Kn9y44nbe0RF9TI4aaQPey8UDj/exec",

  // Paths to photos are relative to the site root.
  assetBase: "../",
  locale: "en-US",
  currency: "KGS",

  contacts: {
    whatsapp: "996506707767",
    telegram: "+996506707767",
    instagram: "lumi.vinetka",
    phoneDisplay: "+996 506 707 767",
    email: "lumiprod2026@gmail.com",
    city: "Bishkek, Kyrgyzstan",
  },
  analytics: { googleAnalytics: "G-31GVLLRGG0" },
  vinetkaSite: "https://lumi.kg/",

  // Interface labels (the Russian ones are defaults in app.js).
  ui: {
    from: "from", onRequest: "Price on request", order: "Book →", more: "Learn more ↗", unknown: "Not sure yet",
    errName: "How should we address you?", errPhone: "We need a number we can call or message",
    sending: "Sending…", submit: "Send request",
    fail: "Could not send the request. Please try again or", failLink: "message us on WhatsApp",
    waHello: "Hello! I'd like to discuss a shoot.", waOrder: "Hello! I'd like to book a shoot: ",
    footer: "Photo and video production for events and business.", allWorks: "All work ↗", collection: "Full collection", collectionAll: "All our work", noDate: "date not set", leadType: "LUMI Prod EN (prod.lumi.kg/en)",
  },

  hero: [
    { img: "img/work/ev-dance.webp", label: "Dancing at a party" },
    { img: "img/work/food-burger.webp", label: "Burger shot for a menu" },
    { img: "img/work/st-cream.webp", label: "Cosmetics commercial shoot" },
  ],

  advantages: [
    { title: "8+ years", text: "Events, advertising, food and interiors for businesses in Bishkek." },
    { title: "Photo, video, drone", text: "One team covers the whole shoot — no need to hire three contractors." },
    { title: "Fast", text: "Finished event photos and video within a week." },
    { title: "Under contract", text: "Deadlines, scope and price are agreed before the shoot." },
  ],

  services: [
    { id: "events", title: "Events", text: "Birthdays, corporate parties, weddings, presentations. Leave your happy moments to professionals.", price: 3500, unit: "per hour", img: "img/work/ev-party-group.webp", collection: "https://baijanovphoto.com/events" },
    { id: "studio", title: "Studio & commercial", text: "Portraits, advertising shots with models and products, content for brand social media.", price: null, img: "img/work/st-window.webp", collection: "https://baijanovphoto.com/studio" },
    { id: "food", title: "Food photography", text: "Appetizing photos for restaurant menus and social media.", price: null, img: "img/work/food-pour.webp", collection: "https://baijanovphoto.com/Food" },
    { id: "product", title: "Product photography", text: "Bottles, packaging, accessories — for brands, catalogues and ads.", price: null, img: "img/work/prod-whisky.webp", collection: "https://baijanovphoto.com/predmetnye" },
    { id: "marketplace", title: "Marketplace photos", text: "Informative, selling product photos — on a model or on a clean background.", price: null, img: "img/work/mp-grey.webp", collection: "https://baijanovphoto.com/marketplace" },
    { id: "interior", title: "Interiors", text: "Hotels and apartments — photos ready for Booking and Airbnb. Aerial shots on request.", price: null, img: "img/work/int-lounge.webp", collection: "https://baijanovphoto.com/interernye-airbnb-booking-" },
    { id: "video", title: "Video", text: "Event highlight films, full event recording, content for Reels.", price: 4500, unit: "per hour", img: "img/work/ev-speaker.webp" },
    { id: "drone", title: "Drone shots", text: "Photo and video from above: the building, the venue, a group shot of all guests.", price: 4500, unit: "per hour", img: "img/work/int-hotel.webp" },
    { id: "albums", title: "Graduation albums", text: "School and university yearbooks, turnkey: shoot, design and print. Prices, templates and a calculator are on a separate site (in Russian).", price: null, img: "img/work/alb-books.webp", href: "https://lumi.kg/", linkText: "Go to lumi.kg ↗" },
  ],

  about: {
    title: "The LUMI Prod team",
    text: "We have been shooting for more than 8 years. LUMI's team of photographers and videographers takes on shoots of any scale — from studio product shots to corporate events with hundreds of guests.",
    team: [],
  },

  categories: [
    { id: "all", name: "All", collection: "https://baijanovphoto.com/" },
    { id: "events", name: "Events", collection: "https://baijanovphoto.com/events" },
    { id: "studio", name: "Studio & ads", collection: "https://baijanovphoto.com/studio" },
    { id: "food", name: "Food", collection: "https://baijanovphoto.com/Food" },
    { id: "product", name: "Product", collection: "https://baijanovphoto.com/predmetnye" },
    { id: "marketplace", name: "Marketplace", collection: "https://baijanovphoto.com/marketplace" },
    { id: "interior", name: "Interiors", collection: "https://baijanovphoto.com/interernye-airbnb-booking-" },
  ],
  portfolio: [
    { cat: "events", img: "img/work/ev-dance.webp", label: "Party" },
    { cat: "food", img: "img/work/food-burger.webp", label: "Burger for a menu" },
    { cat: "studio", img: "img/work/st-dancer.webp", label: "Studio portrait" },
    { cat: "interior", img: "img/work/int-restaurant.webp", label: "Restaurant" },
    { cat: "events", img: "img/work/ev-fun.webp", label: "Birthday" },
    { cat: "product", img: "img/work/prod-singleton.webp", label: "Whisky ad" },
    { cat: "events", img: "img/work/ev-table.webp", label: "Banquet details" },
    { cat: "studio", img: "img/work/st-cream.webp", label: "Cosmetics ad" },
    { cat: "food", img: "img/work/food-cocktail.webp", label: "Cocktail" },
    { cat: "events", img: "img/work/ev-baby.webp", label: "First birthday" },
    { cat: "interior", img: "img/work/int-living.webp", label: "Apartment" },
    { cat: "events", img: "img/work/ev-kpmg.webp", label: "Corporate event" },
    { cat: "product", img: "img/work/prod-wine.webp", label: "Wine at the bar" },
    { cat: "studio", img: "img/work/st-reader.webp", label: "Business portrait" },
    { cat: "marketplace", img: "img/work/mp-grey.webp", label: "Clothing on a model" },
    { cat: "food", img: "img/work/food-rolls.webp", label: "Rolls" },
    { cat: "events", img: "img/work/ev-couple.webp", label: "Love story" },
    { cat: "interior", img: "img/work/int-lounge.webp", label: "Lounge" },
    { cat: "events", img: "img/work/ev-speaker.webp", label: "Presentation" },
    { cat: "food", img: "img/work/food-coffee.webp", label: "Iced coffee" },
    { cat: "product", img: "img/work/prod-menus.webp", label: "Wooden menus" },
    { cat: "studio", img: "img/work/st-man-bw.webp", label: "Black-and-white portrait" },
    { cat: "events", img: "img/work/ev-decor.webp", label: "Photo zone" },
    { cat: "food", img: "img/work/food-steak.webp", label: "Steak" },
    { cat: "interior", img: "img/work/int-hall.webp", label: "Restaurant hall" },
    { cat: "events", img: "img/work/ev-dinner.webp", label: "Dinner" },
    { cat: "product", img: "img/work/prod-glass.webp", label: "Drink on white" },
    { cat: "studio", img: "img/work/st-jar.webp", label: "Beauty shoot" },
    { cat: "marketplace", img: "img/work/mp-black.webp", label: "Product card" },
    { cat: "events", img: "img/work/ev-cake.webp", label: "Cake" },
    { cat: "food", img: "img/work/food-salt.webp", label: "Kitchen in motion" },
    { cat: "interior", img: "img/work/int-room.webp", label: "Living room" },
    { cat: "events", img: "img/work/ev-wedding-sign.webp", label: "Wedding" },
    { cat: "events", img: "img/work/ev-friends.webp", label: "Evening guests" },
    { cat: "marketplace", img: "img/work/mp-back.webp", label: "Back view" },
  ],

  prices: [
    { title: "Photographer", price: 3500, unit: "per hour", text: "Reportage, guest portraits, details." },
    { title: "Videographer", price: 4500, unit: "per hour", text: "Highlight film with music and the best moments." },
    { title: "Drone shots", price: 4500, unit: "per hour", text: "Photo and video from above — added to a photographer or videographer." },
    { title: "Full event recording", price: 15000, unit: "separate operator", text: "Non-stop, from start to finish — in addition to the videographer." },
    { title: "Photographer for the evening", price: 19000, unit: "18:00–23:00", text: "The whole evening: welcome, ceremony, banquet, dancing." },
    { title: "Videographer for the evening", price: 25000, unit: "18:00–23:00, 1 camera", text: "Video of the whole evening with one camera." },
  ],
  pricesNote: "Studio and commercial, food, product, marketplace and interior shoots are priced per task: number of shots, location, props. We reply with a price the same day.",

  videos: [
    { title: "LUMI Prod showreel", video: "" },
  ],

  steps: [
    { title: "Request", text: "Send a request on the site or message us on WhatsApp or Telegram. We get back within a day." },
    { title: "Brief", text: "We discuss the task, date, location and style, and fix the price and deadlines in a contract." },
    { title: "Shoot", text: "We arrive early, set up the light and shoot — you focus on your guests or your business." },
    { title: "Delivery", text: "Selection and editing within a week. You get a link to an online gallery." },
  ],

  faq: [
    { q: "When will the photos and video be ready?", a: "Within one week after the shoot." },
    { q: "How many photos will we get?", a: "It depends on the length and format. We give an estimate when you send a request; for studio and product shoots the number of shots is agreed in advance." },
    { q: "How do you deliver the files?", a: "Via a link to an online gallery: view, download everything and share it with your guests." },
    { q: "How does payment work?", a: "A prepayment reserves the date; terms are fixed in the contract. Cash or bank transfer." },
    { q: "Do you speak English?", a: "Yes, we can work with you in English — message us on WhatsApp, Telegram or by email." },
    { q: "Can you shoot an interior from the air?", a: "Yes, drone aerial shots on request. We prepare photos that meet Booking and Airbnb requirements." },
    { q: "Do you work outside Bishkek?", a: "Yes. Travel outside the city is priced separately." },
    { q: "Can we book photo and video together?", a: "Yes, and it is more convenient: a photographer and videographer from one team don't get in each other's shots." },
  ],
};
