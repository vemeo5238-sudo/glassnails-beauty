/* Glass Nails PMU — dựng header, footer, popup đặt lịch và các khối nội dung từ data.js */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const page = document.body.dataset.page || "home";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- top bar + header ---------- */
  const links = [
    ["index.html", "Home", "home"],
    ["index.html#about", "About Us", "about"],
    ["services.html", "Services", "services"],
    ["index.html#gallery", "Gallery", "gallery"],
    ["index.html#contact", "Contact", "contact"],
  ];
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="topbar"><div class="wrap">
      <span>${esc(SALON.address)}</span>
      <a href="tel:${SALON.phoneRaw}">Call us: ${esc(SALON.phone)}</a>
    </div></div>
    <header class="nav"><div class="wrap">
      <a class="brand" href="index.html" aria-label="${esc(SALON.name)} home">
        <img class="logo-full" src="images/logo.webp" alt="${esc(SALON.name)}" width="898" height="900">
      </a>
      <ul class="menu" id="menu">
        ${links.map(([h, t, k]) => `<li><a href="${h}" class="${k === page ? "on" : ""}">${t}</a></li>`).join("")}
        <li><a href="#" class="btn btn-silver" data-book style="color:var(--ink)">Book Now</a></li>
      </ul>
      <button class="burger" aria-label="Menu" id="burger">☰</button>
    </div></header>`);
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
  document.querySelectorAll("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));

  /* ---------- footer ---------- */
  const socials = Object.entries(SALON.social).filter(([, u]) => u);
  document.body.insertAdjacentHTML("beforeend", `
    <footer><div class="wrap">
      <a class="brand" href="index.html"><img class="logo-full foot" src="images/logo.webp" alt="${esc(SALON.name)}" width="898" height="900" loading="lazy"></a>
      <p>${esc(SALON.address)} · <a href="tel:${SALON.phoneRaw}">${esc(SALON.phone)}</a></p>
      ${socials.length ? `<div class="soc">${socials.map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${k}</a>`).join("")}</div>` : "<br>"}
      <p>© ${new Date().getFullYear()} ${esc(SALON.name)}. All rights reserved.</p>
    </div></footer>
    <div class="modal" id="bookModal" role="dialog" aria-modal="true" aria-label="Book an appointment">
      <div class="box">
        <button class="x" aria-label="Close" data-close>×</button>
        <h3>Book Your Visit</h3>
        <p>Call or text us to choose your service and time. Walk-ins are welcome for nail services; PMU is by appointment only.</p>
        <div class="row">
          <a class="btn btn-silver" href="tel:${SALON.phoneRaw}">Call ${esc(SALON.phone)}</a>
          <a class="btn btn-ghost" href="sms:${SALON.phoneRaw}">Send a Text</a>
        </div>
      </div>
    </div>`);
  const modal = $("#bookModal");
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-book]")) { e.preventDefault(); modal.classList.add("open"); }
    if (e.target === modal || e.target.closest("[data-close]")) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open")));

  /* ---------- popup khuyến mãi 10% OFF (hiện 1 lần mỗi lần khách mở web) ---------- */
  if (typeof PROMO_POPUP !== "undefined" && PROMO_POPUP.enabled) {
    const P = PROMO_POPUP;
    const ico = {
      facebook: '<path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/>',
      instagram: '<path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>',
    };
    const soc = Object.entries(SALON.social).filter(([k, u]) => u && ico[k])
      .map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${k}"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">${ico[k]}</svg></a>`).join("");
    /* Nếu có ảnh khuyến mãi (P.image) thì popup hiện ảnh; các vùng bấm được đặt đè lên ảnh theo % */
    const spot = (cls, l, t, w, h, inner) => `<a ${inner} class="hot ${cls}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></a>`;
    const imgPopup = P.image ? `
      <div class="modal promo-pop img" id="promoModal" role="dialog" aria-modal="true" aria-label="Special offers">
        <div class="pimg">
          <button class="x" aria-label="Close" data-close>×</button>
          <img src="${P.image}" alt="10% off on main service: Monday medical staff, Tuesday students and military, Wednesday teachers and seniors, and 10% off on your birthday. Call (479) 444-7005." width="1072" height="1467">
          ${spot("hot-book", 31, 88.6, 38, 7.6, 'href="#" data-book aria-label="Book now"')}
          ${spot("tel", 35, 80.3, 30, 3.8, `href="tel:${SALON.phoneRaw}" aria-label="Call ${esc(SALON.phone)}"`)}
          ${SALON.social.facebook ? spot("soc", 44, 75.8, 6, 3.6, `href="${SALON.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook"`) : ""}
          ${SALON.social.instagram ? spot("soc", 51, 75.8, 6, 3.6, `href="${SALON.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram"`) : ""}
        </div>
      </div>` : "";
    document.body.insertAdjacentHTML("beforeend", imgPopup || `
      <div class="modal promo-pop" id="promoModal" role="dialog" aria-modal="true" aria-label="Special offers">
        <div class="pbox">
          <button class="x" aria-label="Close" data-close>×</button>
          <span class="beam l"></span><span class="beam r"></span>
          <img class="plogo" src="images/logo.webp" alt="${esc(SALON.name)}" width="898" height="900">
          <div class="pbig"><span class="pnum">${esc(P.percent)}</span><span class="poff"><b>% OFF</b><small>ON MAIN SERVICE</small></span></div>
          <div class="pdays">${P.days.map(([d, w]) => `<div><span class="pill">${esc(d)}</span><strong>${esc(w)}</strong></div>`).join("")}</div>
          <div class="pribbon"><span>✦</span></div>
          ${P.birthday ? `<div class="pbday"><span class="pnum sm">${esc(P.percent)}</span><span class="poff"><b>%</b><b>OFF</b></span><span class="sep"></span><strong>ON YOUR<br>BIRTHDAY</strong></div>` : ""}
          ${P.note ? `<p class="pnote">${esc(P.note)}</p>` : ""}
          ${soc ? `<div class="psoc">${soc}</div>` : ""}
          <p class="pcontact"><a href="tel:${SALON.phoneRaw}">☎ ${esc(SALON.phone)}</a><br>${esc(SALON.address)}</p>
          <a href="#" class="btn btn-silver" data-book>Book Now</a>
        </div>
      </div>`);
    const pm = $("#promoModal");
    pm.addEventListener("click", (e) => { if (e.target === pm || e.target.closest("[data-close],[data-book]")) pm.classList.remove("open"); });
    document.addEventListener("click", (e) => { if (e.target.closest("[data-promo]")) { e.preventDefault(); pm.classList.add("open"); } });
    let seen = false;
    try { seen = sessionStorage.getItem("gn_promo_seen") === "1"; } catch (_) {}
    if (!seen) {
      setTimeout(() => pm.classList.add("open"), 700);
      try { sessionStorage.setItem("gn_promo_seen", "1"); } catch (_) {}
    }
  }

  /* ---------- content blocks (render only if container exists) ---------- */
  const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  fill("stats", STATS.map((s) => `<div><b class="shine">${esc(s.num)}</b><span>${esc(s.label)}</span></div>`).join(""));

  const priceRow = (n, p, t) => `<div class="price"><div><div class="n">${esc(n)}</div>${t ? `<div class="t">${esc(t)}</div>` : ""}</div><span class="dots"></span><div class="p">${esc(p)}</div></div>`;
  fill("popular", POPULAR.map((x) => priceRow(x.name, x.price, x.desc)).join(""));

  fill("serviceCards", MENU.map((g) => `
    <div class="card reveal">${g.image
      ? `<a class="card-img" href="services.html#${g.id}" tabindex="-1" aria-hidden="true"><img src="${g.image}" alt="" width="880" height="550" loading="lazy"></a>`
      : `<div class="ic">${g.icon}</div>`}<h3>${esc(g.title)}</h3><p>${esc(g.intro)}</p>
    <a class="card-link" href="services.html#${g.id}">View prices</a></div>`).join(""));

  fill("menuTabs", MENU.map((g) => `<a href="#${g.id}">${esc(g.title)}</a>`).join(""));
  fill("fullMenu", MENU.map((g) => `
    <div class="menu-group reveal" id="${g.id}"><h3>${esc(g.title)}</h3><div class="divider">✦</div>
    <p class="intro">${esc(g.intro)}</p>${g.items.map((i) => priceRow(i[0], i[1], i[2])).join("")}
    ${(g.photos || []).map((ph) => `<h4 class="ph-title">${esc(ph.title)}</h4>
      ${ph.feature ? `<figure class="svc-feature"><a href="${ph.feature}" data-lightbox><img src="${ph.feature}" alt="${esc(ph.caption || ph.title)}" loading="lazy"></a><figcaption>${esc(ph.caption || "")}</figcaption></figure>` : ""}
      <div class="svc-photos${ph.wide ? " wide" : ""}">${ph.list.map((src, k) =>
      `<a href="${src}" data-lightbox><img src="${src}" alt="${esc(ph.title)} ${k + 1}" loading="lazy"></a>`).join("")}</div>`).join("")}</div>`).join(""));

  /* Xem ảnh lớn khi bấm vào ảnh dịch vụ */
  document.body.insertAdjacentHTML("beforeend", `<div class="modal lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo"><button class="x" aria-label="Close" data-close>×</button><img alt=""></div>`);
  const lb = $("#lightbox");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lightbox]");
    if (a) { e.preventDefault(); lb.querySelector("img").src = a.getAttribute("href"); lb.querySelector("img").alt = a.querySelector("img").alt; lb.classList.add("open"); }
    else if (e.target === lb || e.target.closest("#lightbox [data-close]")) lb.classList.remove("open");
  });

  fill("promos", PROMOS.map((p) => `<div class="promo"><i>✦</i><span>${esc(p)}</span></div>`).join(""));

  const rv = document.getElementById("testimonials");
  if (rv) rv.hidden = !REVIEWS.length;
  fill("reviews", REVIEWS.map((r) => `
    <div class="review reveal"><div class="st">${"★".repeat(r.stars)}</div><p>“${esc(r.text)}”</p><b>— ${esc(r.name)}</b></div>`).join(""));

  fill("hours", SALON.hours.map(([d, h]) => `<tr><td>${esc(d)}</td><td>${esc(h)}</td></tr>`).join(""));
  fill("contactInfo", `
    <p>${esc(SALON.address)}</p>
    <p><a href="tel:${SALON.phoneRaw}">${esc(SALON.phone)}</a>${SALON.email ? ` · <a href="mailto:${SALON.email}">${esc(SALON.email)}</a>` : ""}</p>
    <p>Owner: ${esc(SALON.owner)} · Since ${SALON.founded}</p>`);
  const map = document.getElementById("map");
  if (map) map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(SALON.mapQuery + " " + SALON.address) + "&output=embed";

  /* Thư viện ảnh — danh sách GALLERY trong data.js */
  fill("galleryGrid", GALLERY.map(([src, alt, pos]) =>
    `<a href="${src}" data-lightbox class="reveal"><img src="${src}" alt="${esc(alt)}" loading="lazy"${pos ? ` style="object-position:${pos}"` : ""}></a>`).join(""));

  /* ---------- hiệu ứng hiện dần khi cuộn ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
  setTimeout(() => document.querySelectorAll(".reveal").forEach((el) => io.observe(el)), 0);
})();
