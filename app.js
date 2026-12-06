(() => {
  const P = window.PROD;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => Math.round(n).toLocaleString(P.locale || "ru-RU") + " " + P.currency;
  // Подписи интерфейса. Русские — по умолчанию, английская версия (en/content.js) переопределяет их в P.ui.
  const T = Object.assign({
    from: "от", onRequest: "Цена — по задаче", order: "Заказать →", more: "Подробнее ↗", unknown: "Пока не знаю",
    errName: "Как к вам обращаться?", errPhone: "Нужен номер, по которому можно перезвонить",
    sending: "Отправляем…", submit: "Отправить заявку",
    fail: "Не получилось отправить заявку. Попробуйте ещё раз или", failLink: "напишите нам в WhatsApp",
    waHello: "Здравствуйте! Хочу обсудить съёмку.", waOrder: "Здравствуйте! Хочу заказать съёмку: ",
    footer: "Фото- и видеосъёмка мероприятий и бизнеса.",
    allWorks: "Все работы ↗", collection: "Вся коллекция", collectionAll: "Все наши работы", noDate: "дата не указана", leadType: "LUMI Prod (prod.lumi.kg)",
  }, P.ui);
  // Фото: img/work/x.webp — большое (1600px, для лайтбокса), img/work/s/x.webp — маленькое (720px, для сетки).
  const big = (p) => (P.assetBase || "") + p;
  const small = (p) => big(p.replace("img/work/", "img/work/s/"));

  // ---------- Google Analytics: включается, когда в content.js вписан ID ----------
  const AN = P.analytics || {};
  if (AN.googleAnalytics) {
    const g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + AN.googleAnalytics;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", AN.googleAnalytics);
  }
  // Цели: заявка, клик в WhatsApp / Telegram / телефон, переход на lumi.kg.
  const goal = (name) => {
    try {
      if (AN.googleAnalytics && window.gtag) gtag("event", name);
    } catch (e) {}
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    if (a.href.includes("wa.me")) goal("whatsapp");
    else if (a.href.includes("t.me")) goal("telegram");
    else if (a.href.startsWith("tel:")) goal("phone");
    else if (a.href.includes("lumi.kg") && !a.href.includes("prod.lumi.kg")) goal("to_vinetka");
  });

  // ---------- Главный экран ----------
  $("heroCollage").innerHTML = P.hero
    .map((h, i) => `<img class="hero__ph hero__ph--${i + 1}" src="${esc(i === 0 ? big(h.img) : small(h.img))}" alt="${esc(h.label)}"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>`)
    .join("");
  $("advantages").innerHTML = P.advantages.map((a) => `<li><strong>${esc(a.title)}</strong><span>${esc(a.text)}</span></li>`).join("");

  // ---------- Услуги ----------
  $("serviceList").innerHTML = P.services
    .map((s) => `<article class="svc${s.href ? " svc--ext" : ""}">
        ${s.collection || s.href
          ? `<a class="svc__ph" href="${esc(s.collection || s.href)}"${s.collection ? ' target="_blank" rel="noopener"' : ""}><img src="${esc(small(s.img))}" alt="${esc(s.title)}" loading="lazy"></a>`
          : `<div class="svc__ph"><img src="${esc(small(s.img))}" alt="${esc(s.title)}" loading="lazy"></div>`}
        <div class="svc__body">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          ${s.href ? "" : `<p class="svc__price">${s.price ? `${T.from} ${money(s.price)} <small>${esc(s.unit || "")}</small>` : T.onRequest}</p>`}
          ${s.href
            ? `<a class="btn btn--ghost btn--small svc__ext" href="${esc(s.href)}">${esc(s.linkText || T.more)}</a>`
            : `<div class="svc__links"><a class="svc__link" href="#request" data-service="${esc(s.id)}">${esc(T.order)}</a>${s.collection ? `<a class="svc__link svc__link--muted" href="${esc(s.collection)}" target="_blank" rel="noopener">${esc(T.allWorks)}</a>` : ""}</div>`}
        </div>
      </article>`)
    .join("");

  // ---------- Портфолио ----------
  let current = "all";
  let expanded = false;
  const PAGE = 16; // столько фото видно сразу, остальные — по кнопке «Показать ещё»
  let shown = [];
  $("filters").innerHTML = P.categories
    .filter((c) => c.id === "all" || P.portfolio.some((p) => p.cat === c.id))
    .map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${esc(c.name)}</button>`)
    .join("");
  function renderGallery() {
    shown = P.portfolio.filter((p) => current === "all" || p.cat === current);
    const visible = expanded ? shown : shown.slice(0, PAGE);
    $("moreBtn").hidden = visible.length >= shown.length;
    // Полная коллекция выбранного направления — на baijanovphoto.com
    const cat = P.categories.find((c) => c.id === current) || {};
    $("collectionLink").hidden = !cat.collection;
    if (cat.collection) {
      $("collectionLink").href = cat.collection;
      $("collectionLink").textContent = current === "all" ? `${T.collectionAll} ↗` : `${T.collection} «${cat.name}» ↗`;
    }
    $("gallery").innerHTML = visible
      .map((p, i) => `<button class="gal" data-i="${i}" aria-label="${esc(p.label)}"><img src="${esc(small(p.img))}" alt="${esc(p.label)}" loading="lazy"></button>`)
      .join("");
    document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === current));
  }
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    current = b.dataset.cat;
    expanded = false;
    renderGallery();
  });
  $("gallery").addEventListener("click", (e) => {
    const b = e.target.closest(".gal");
    if (b) openLightbox(+b.dataset.i);
  });
  $("moreBtn").addEventListener("click", () => {
    expanded = true;
    renderGallery();
  });
  renderGallery();

  // Видео
  const ytId = (url) => (url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const videos = (P.videos || []).filter((v) => v.video && ytId(v.video));
  $("videos").innerHTML = videos
    .map((v) => `<figure class="video"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(v.video)}" title="${esc(v.title)}" loading="lazy" allowfullscreen></iframe><figcaption>${esc(v.title)}</figcaption></figure>`)
    .join("");
  $("videoBlock").hidden = !videos.length;

  // ---------- Цены, шаги, вопросы ----------
  $("priceList").innerHTML = P.prices
    .map((e) => `<article class="ev"><h3>${esc(e.title)}</h3><p class="ev__price">${money(e.price)} <small>${esc(e.unit)}</small></p><p class="ev__text">${esc(e.text)}</p></article>`)
    .join("");
  $("pricesNote").textContent = P.pricesNote || "";
  $("steps").innerHTML = P.steps.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
  $("faqList").innerHTML = P.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

  // ---------- Разметка для Google: вопросы-ответы и услуги ----------
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: P.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: P.services.filter((s) => !s.href).map((s, i) => ({
        "@type": "ListItem", position: i + 1,
        item: Object.assign(
          { "@type": "Service", name: s.title, description: s.text, areaServed: P.contacts.city, provider: { "@type": "ProfessionalService", name: "LUMI Prod" } },
          s.price ? { offers: { "@type": "Offer", price: s.price, priceCurrency: "KGS" } } : {}
        ),
      })),
    },
  ]);
  document.head.appendChild(ld);

  // ---------- О нас ----------
  const A = P.about;
  if (A) {
    $("aboutTitle").textContent = A.title;
    $("aboutText").textContent = A.text;
    $("aboutTeam").hidden = !(A.team && A.team.length);
    $("aboutTeam").innerHTML = (A.team || []).map((m) => `<li><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></li>`).join("");
  } else $("about").hidden = true;

  // ---------- Контакты ----------
  const K = P.contacts;
  const wa = (text) => `https://wa.me/${K.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  $("waLink").href = wa(T.waHello);
  $("footerCity").textContent = `${T.footer} ${K.city}`;
  const tg = `https://t.me/${K.telegram}`;
  ["tgLink", "footerTg"].forEach((id) => ($(id).href = tg));
  $("footerPhone").href = `tel:+${K.whatsapp}`;
  $("footerPhone").textContent = K.phoneDisplay;
  $("footerWa").href = wa();
  $("footerIg").href = `https://instagram.com/${K.instagram}`;
  $("footerIg").textContent = `@${K.instagram}`;
  $("footerEmail").href = `mailto:${K.email}`;
  $("footerEmail").textContent = K.email;
  $("footerCopy").textContent = `© ${new Date().getFullYear()} LUMI Prod`;
  ["navVinetka", "vinetkaCta", "footerVinetka"].forEach((id) => ($(id).href = P.vinetkaSite));

  // ---------- Заявка ----------
  const serviceName = (id) => (P.services.find((s) => s.id === id) || {}).title || T.unknown;
  $("f-service").innerHTML =
    P.services.filter((s) => !s.href).map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join("") + `<option value="">${esc(T.unknown)}</option>`;

  document.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-service]");
    if (!pick) return;
    $("f-service").value = pick.dataset.service;
    focusForm();
  });

  const rules = {
    name: (v) => (v ? "" : T.errName),
    phone: (v) => (v.replace(/\D/g, "").length >= 9 ? "" : T.errPhone),
  };
  let submitted = false;
  function checkField(input) {
    const msg = rules[input.name](input.value.trim());
    $(`f-${input.name}-err`).textContent = msg;
    if (msg) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    return !msg;
  }
  Object.keys(rules).forEach((name) => {
    const input = $("requestForm")[name];
    input.addEventListener("input", () => submitted && checkField(input));
    input.addEventListener("blur", () => input.value.trim() && checkField(input));
  });

  $("requestForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    submitted = true;
    const invalid = Object.keys(rules).map((n) => f[n]).filter((input) => !checkField(input));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    $("formError").textContent = "";
    const service = serviceName(f.service.value);
    const date = f.date.value.trim();
    const comment = f.comment.value.trim();
    // Та же CRM-таблица, что у lumi.kg. Её Apps Script ждёт поля школы и класса —
    // кладём туда направление и дату, а в «Пакет» — пометку, что заявка с LUMI Prod.
    const payload = {
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      school: "LUMI Prod — " + service,
      grade: date || T.noDate,
      count: "",
      type: T.leadType,
      estimate: comment,
      website: f.website.value,
    };
    const btn = $("formSubmit");
    btn.disabled = true;
    btn.textContent = T.sending;
    try {
      if (!P.crmEndpoint) throw new Error("crmEndpoint не задан в content.js");
      // text/plain — без CORS-preflight, который Apps Script не поддерживает.
      const res = await fetch(P.crmEndpoint, { method: "POST", body: JSON.stringify(payload) });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error || "CRM отклонила заявку");
      goal("lead");
      f.hidden = true;
      $("formDone").hidden = false;
      $("formDone").focus();
    } catch (err) {
      console.error(err);
      $("formError").innerHTML =
        `${esc(T.fail)} <a href="${wa(T.waOrder + service + (date ? ", " + date : ""))}" target="_blank" rel="noopener">${esc(T.failLink)}</a>.`;
    } finally {
      btn.disabled = false;
      btn.textContent = T.submit;
    }
  });

  function focusForm() {
    const f = $("requestForm");
    const first = ["name", "phone"].map((n) => f[n]).find((i) => !i.value.trim()) || f.comment;
    setTimeout(() => first.focus({ preventScroll: true }), 400);
  }

  // ---------- Лайтбокс с листанием ----------
  const lb = $("lightbox");
  let lbIndex = 0;
  function showLb(i) {
    lbIndex = (i + shown.length) % shown.length;
    const p = shown[lbIndex];
    $("lightboxImg").src = big(p.img);
    $("lightboxImg").alt = p.label;
    $("lightboxCaption").textContent = `${p.label} · ${lbIndex + 1} / ${shown.length}`;
  }
  function openLightbox(i) {
    showLb(i);
    lb.showModal();
  }
  $("lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
  $("lbNext").addEventListener("click", () => showLb(lbIndex + 1));
  $("lightboxClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => e.target === lb && lb.close());
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showLb(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  // ---------- Мобильное меню ----------
  const burger = $("burger");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menu-open", open);
  });
  const closeMenu = () => {
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };
  $("navLinks").addEventListener("click", (e) => e.target.closest("a") && closeMenu());
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  // ---------- Текущий раздел в меню ----------
  const navLinks = [...document.querySelectorAll("#navLinks a[href^='#']")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) navLinks.forEach((a) => a.toggleAttribute("aria-current", a.hash === "#" + en.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.map((a) => document.querySelector(a.hash)).filter(Boolean).forEach((s) => spy.observe(s));
  }
})();
