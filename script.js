/* Glass Nails PMU — dựng header, footer, popup đặt lịch và các khối nội dung từ data.js */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const page = document.body.dataset.page || "home";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- top bar + header ---------- */
  const links = [
    ["/", "Home", "home"],
    ["/about/", "About Us", "about"],
    ["/services/", "Services", "services"],
    ["/gallery/", "Gallery", "gallery"],
    ["/contact/", "Contact", "contact"],
  ];
  /* Địa chỉ gọn: /about/, /gallery/, /contact/ là các mục trên trang chủ; /services/pmu/ là nhóm dịch vụ.
     Link kiểu cũ (index.html#about) được đổi sang địa chỉ mới. */
  const SECTIONS = ["about", "gallery", "contact"];
  const pathPart = (n) => location.pathname.split("/").filter(Boolean)[n] || "";
  if (page === "home") {
    const old = location.hash.slice(1);
    if (SECTIONS.includes(old)) history.replaceState(null, "", `/${old}/`);
    else if (/index\.html$/.test(location.pathname)) history.replaceState(null, "", "/");
  }
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="topbar"><div class="wrap">
      <span>${esc(SALON.address)}</span>
      <a href="tel:${SALON.phoneRaw}">Call us: ${esc(SALON.phone)}</a>
    </div></div>
    <header class="nav"><div class="wrap">
      <a class="brand" href="/" aria-label="${esc(SALON.name)} home">
        <img class="logo-full" src="images/logo.webp" alt="${esc(SALON.name)}" width="898" height="900">
      </a>
      <ul class="menu" id="menu">
        ${links.map(([h, t, k]) => `<li><a href="${h}" data-nav="${k}">${t}</a></li>`).join("")}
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
      <a class="brand" href="/"><img class="logo-full foot" src="images/logo.webp" alt="${esc(SALON.name)}" width="898" height="900" loading="lazy"></a>
      <p>${esc(SALON.address)} · <a href="tel:${SALON.phoneRaw}">${esc(SALON.phone)}</a></p>
      ${socials.length ? `<div class="soc">${socials.map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${k}</a>`).join("")}</div>` : "<br>"}
      <p>© ${new Date().getFullYear()} ${esc(SALON.name)}. All rights reserved.</p>
    </div></footer>
    <div class="modal" id="bookModal" role="dialog" aria-modal="true" aria-label="Book an appointment">
      <div class="box">
        <button class="x" aria-label="Close" data-close>×</button>
        <h3>Book Your Visit</h3>
        <div class="book-what" id="bookWhat" hidden></div>
        <p>Call or text us to choose your service and time. Walk-ins are welcome for nail services; PMU is by appointment only.</p>
        <div class="row">
          <a class="btn btn-silver" href="tel:${SALON.phoneRaw}">Call ${esc(SALON.phone)}</a>
          <a class="btn btn-ghost" id="bookSms" href="sms:${SALON.phoneRaw}">Send a Text</a>
        </div>
      </div>
    </div>`);
  const modal = $("#bookModal");
  document.addEventListener("click", (e) => {
    const bk = e.target.closest("[data-book]");
    if (bk) {
      e.preventDefault();
      const what = bk.dataset.book;                       // tên dịch vụ nếu bấm Book trên thẻ dịch vụ
      $("#bookWhat").textContent = what || "";
      $("#bookWhat").hidden = !what;
      $("#bookSms").href = `sms:${SALON.phoneRaw}` + (what ? `?&body=${encodeURIComponent(`Hi, I'd like to book: ${what}`)}` : "");
      modal.classList.add("open");
    }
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
          <img src="${P.image}" alt="10% off on main service for new customers, and 10% off on your birthday. Call (479) 444-7005." width="1072" height="1467">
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

  /* trang chủ: PMU đứng đầu, các nhóm khác giữ thứ tự */
  const isPmu = (g) => g.id === "pmu";
  fill("serviceCards", [...MENU.filter(isPmu), ...MENU.filter((g) => !isPmu(g))].map((g) => `
    <div class="card reveal">${g.image
      ? `<a class="card-img" href="/services/${g.id}/" tabindex="-1" aria-hidden="true"><img src="${g.image}" alt="" width="960" height="720" loading="lazy"></a>`
      : `<div class="ic">${g.icon}</div>`}<h3>${esc(g.title)}</h3><p>${esc(g.intro)}</p>
    <a class="card-link" href="/services/${g.id}/">View prices</a></div>`).join(""));

  /* ---------- trang Services: nút chọn nhóm + thẻ từng dịch vụ (/services/pmu/ mở thẳng nhóm PMU) ---------- */
  const ICONS = {
    stones: '<ellipse cx="32" cy="50" rx="20" ry="7"/><ellipse cx="32" cy="37" rx="15" ry="6"/><ellipse cx="32" cy="26" rx="10" ry="5"/><path d="M26 16c-3-3 3-5 0-9M36 16c-3-3 3-5 0-9"/>',
    snow: '<path d="M32 8v48M11 20l42 24M53 20 11 44M26 12l6 6 6-6M26 52l6-6 6 6M12 28l8-2-2-8M52 36l-8 2 2 8M52 28l-8-2 2-8M12 36l8 2-2 8"/>',
    citrus: '<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="18"/><path d="M32 14v36M14 32h36M19.5 19.5l25 25M44.5 19.5l-25 25"/>',
    lotus: '<path d="M32 12c8 9 10 22 0 36-10-14-8-27 0-36zM32 48C20 46 13 36 14 24c7 1 12 5 14 10M32 48c12-2 19-12 18-24-7 1-12 5-14 10M32 48C21 52 11 48 6 38c4-2 8-2 11 0M32 48c11 4 21 0 26-10-4-2-8-2-11 0"/>',
    foot: '<path d="M25 24c-5 2-6 8-4 14 2 5 1 8 1 12 0 5 4 8 8 8 5 0 8-4 7-9-1-6 3-9 4-15 1-7-7-13-16-10z"/><ellipse cx="22" cy="14" rx="4" ry="5"/><circle cx="31" cy="12" r="3"/><circle cx="38" cy="14" r="2.6"/><circle cx="44" cy="18" r="2.3"/><circle cx="48" cy="23" r="2"/>',
    rose: '<circle cx="32" cy="24" r="15"/><path d="M32 24c0-4 6-4 6 0s-5 7-10 5-6-10 0-13 14 0 14 8M20 33c4 5 15 6 22 1M32 39v19M32 50c-7 1-11-2-13-7 7-1 12 2 13 7zM32 54c6 0 10-3 11-8-6 0-10 3-11 8z"/>',
    volcano: '<path d="M8 54 25 28h14l17 26zM25 28c2 5 5 3 6 8s4 2 5-1 2-4 3-7M32 22V12M25 20c-1-4-4-5-5-9M39 20c1-4 4-5 5-9"/>',
    steam: '<path d="M12 40h40c0 10-8 16-20 16S12 50 12 40zM22 32c-5-6 5-10 0-18M32 32c-5-6 5-10 0-18M42 32c-5-6 5-10 0-18"/>',
    jar: '<rect x="16" y="10" width="32" height="10" rx="2"/><path d="M14 24h36v26c0 3-2 5-5 5H19c-3 0-5-2-5-5zM14 33h36M14 45h36"/>',
    file: '<rect x="26" y="6" width="12" height="52" rx="6" transform="rotate(35 32 32)"/><path d="M38 14l8 6M33 21l8 6M28 28l8 6"/>',
    drop: '<path d="M32 8c10 14 17 22 17 31a17 17 0 0 1-34 0c0-9 7-17 17-31zM24 40c0 5 3 8 8 9"/>',
    bowl: '<path d="M8 32h48c0 14-10 23-24 23S8 46 8 32zM22 24c0-3 4-3 4-7s-3-4-3-7M38 24c0-3 4-3 4-7s-3-4-3-7"/>',
    polish: '<path d="M26 6h12l2 22H24zM20 28h24c3 4 4 8 4 13v12c0 3-2 5-5 5H21c-3 0-5-2-5-5V41c0-5 1-9 4-13zM16 44h32"/>',
    nail: '<path d="M20 58V30c0-13 5-22 12-24 7 2 12 11 12 24v28M20 40c5-6 19-6 24 0M26 24c1-5 3-8 5-10"/>',
    gem: '<path d="M18 12h28l10 14-24 30L8 26zM8 26h48M18 12l6 14 8 30 8-30 6-14M24 26l8-14 8 14"/>',
    brush: '<path d="M52 8 30 34M30 34c5 1 7 5 5 9-3 6-11 11-23 12 4-4 4-8 6-13 2-6 7-9 12-8z"/>',
    spark: '<path d="M28 10c2 14 6 18 20 20-14 2-18 6-20 20-2-14-6-18-20-20 14-2 18-6 20-20zM48 40c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"/>',
    lash: '<path d="M6 30c8 14 18 20 26 20s18-6 26-20M14 40l-6 6M22 46l-4 8M32 50v9M42 46l4 8M50 40l6 6"/>',
    brow: '<path d="M6 28c12-14 32-18 52-6-18-5-34-3-46 8zM12 46c8-9 30-11 40 0-10 9-32 9-40 0z"/><circle cx="32" cy="45" r="5"/>',
  };
  const tabs = $("#menuTabs"), grid = $("#serviceList");
  if (tabs && grid) {
    const price = (p) => (p === "Call" ? "Call for price" : p);
    const pic = (n, v) => (/[./]/.test(v || "")
      ? `<button class="sv-pic" data-lightbox="${v}" aria-label="View photo: ${esc(n)}"><img src="${v}" alt="${esc(n)}" loading="lazy"></button>`
      : `<div class="sv-pic art"><svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[v] || ICONS.spark}</svg></div>`);
    grid.innerHTML = MENU.map((g) => g.items.map(([n, p, t, v]) => `
      <article class="sv" data-cat="${g.id}">${pic(n, v)}<span class="sv-tag">${esc(g.short || g.title)}</span>
        <div class="sv-body"><h3>${esc(n)}</h3><div class="sv-price">${esc(price(p))}</div>${t ? `<p>${esc(t)}</p>` : ""}
        <a href="#" class="sv-book" data-book="${esc(g.title)} – ${esc(n)}" aria-label="Book ${esc(n)}">Book</a></div></article>`).join("")).join("");
    fill("servicePhotos", MENU.filter((g) => g.photos).map((g) => `<div data-cat="${g.id}">${g.photos.map((ph) => `<h4 class="ph-title">${esc(ph.title)}</h4>
      ${ph.feature ? `<figure class="svc-feature"><a href="${ph.feature}" data-lightbox><img src="${ph.feature}" alt="${esc(ph.caption || ph.title)}" loading="lazy"></a><figcaption>${esc(ph.caption || "")}</figcaption></figure>` : ""}
      <div class="svc-photos${ph.wide ? " wide" : ""}">${ph.list.map((src, k) =>
        `<a href="${src}" data-lightbox><img src="${src}" alt="${esc(ph.title)} ${k + 1}" loading="lazy"></a>`).join("")}</div>`).join("")}</div>`).join(""));
    tabs.innerHTML = [{ id: "all", title: "All" }, ...MENU].map((g) => `<a href="/services/${g.id === "all" ? "" : g.id + "/"}" data-tab="${g.id}">${esc(g.short || g.title)}</a>`).join("");

    const show = (id) => {
      const g = MENU.find((x) => x.id === id);
      const cur = g ? id : "all";
      let n = 0;
      document.querySelectorAll("#serviceList [data-cat], #servicePhotos [data-cat]").forEach((el) => {
        el.hidden = cur !== "all" && el.dataset.cat !== cur;
        if (!el.hidden && el.classList.contains("sv")) n++;
      });
      tabs.querySelectorAll("a").forEach((a) => {
        const on = a.dataset.tab === cur;
        a.classList.toggle("on", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      $("#serviceIntro").textContent = g ? g.intro : "Every service at Glass Nails & Spa.";
      $("#serviceCount").textContent = `${n} service${n === 1 ? "" : "s"}`;
    };
    const toTop = () => $("#services").scrollIntoView();
    tabs.addEventListener("click", (e) => {
      const a = e.target.closest("[data-tab]");
      if (!a) return;
      e.preventDefault();
      history.pushState(null, "", a.getAttribute("href"));
      show(a.dataset.tab);
      toTop();
    });
    const old = location.hash.slice(1);                    // link cũ /services/#pmu
    if (old) history.replaceState(null, "", MENU.some((x) => x.id === old) ? `/services/${old}/` : "/services/");
    const jump = () => pathPart(1) && $("#services").scrollIntoView({ behavior: "instant" });
    window.addEventListener("popstate", () => { show(pathPart(1)); jump(); });
    show(pathPart(1));
    jump();
    window.addEventListener("load", () => setTimeout(jump, 50));   // cuộn lại sau khi trang tải xong
  }

  /* Xem ảnh lớn khi bấm vào ảnh dịch vụ */
  document.body.insertAdjacentHTML("beforeend", `<div class="modal lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo"><button class="x" aria-label="Close" data-close>×</button><img alt=""></div>`);
  const lb = $("#lightbox");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lightbox]");
    if (a) { e.preventDefault(); lb.querySelector("img").src = a.dataset.lightbox || a.getAttribute("href"); lb.querySelector("img").alt = a.querySelector("img").alt; lb.classList.add("open"); }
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

  /* ---------- bấm menu trên trang chủ: cuộn tới mục và đổi địa chỉ, không tải lại trang ---------- */
  const mark = () => {
    const cur = page === "home" ? pathPart(0) || "home" : page;
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === cur));
  };
  mark();
  if (page === "home") {
    const go = (behavior) => {
      const el = SECTIONS.includes(pathPart(0)) && document.getElementById(pathPart(0));
      if (el) el.scrollIntoView({ behavior }); else window.scrollTo({ top: 0, behavior });
      mark();
    };
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target) return;
      const h = a.getAttribute("href");
      if (h !== "/" && !SECTIONS.includes(h.replace(/\//g, ""))) return;
      e.preventDefault();
      if (h !== location.pathname) history.pushState(null, "", h);
      go("smooth");
    });
    window.addEventListener("popstate", () => go("instant"));
    if (pathPart(0)) { go("instant"); window.addEventListener("load", () => setTimeout(() => go("instant"), 50)); }
  }

  /* ---------- hiệu ứng hiện dần khi cuộn ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
  setTimeout(() => document.querySelectorAll(".reveal").forEach((el) => io.observe(el)), 0);
})();
