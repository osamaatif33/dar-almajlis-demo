// قوالب مشتركة: الأيقونات، الترويسة، التذييل، بطاقة المنتج
import { brand, categories } from "./data.mjs";

export const ICONS = {
  wa: '<path d="M17.6 6.3A7.9 7.9 0 0 0 4.3 15.9L3 21l5.2-1.3a7.9 7.9 0 0 0 11.3-7.1 7.8 7.8 0 0 0-2.3-5.6Zm-5.5 12a6.5 6.5 0 0 1-3.3-.9l-.3-.2-3 .8.8-2.9-.2-.3a6.6 6.6 0 1 1 6 3.5Zm3.7-4.9c-.2-.1-1.2-.6-1.4-.7s-.3-.1-.5.1l-.6.8c-.1.1-.3.2-.5 0a5.4 5.4 0 0 1-1.6-1 6 6 0 0 1-1.1-1.4c-.1-.2 0-.3.1-.4l.4-.5c.1-.1.1-.2.2-.4s0-.3 0-.4l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4 5 5 0 0 0 3 .6 2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/>',
  phone: '<path d="M6.6 3.5c.6 0 1.1.4 1.3.9l1 2.4c.2.4.1.9-.2 1.2l-1 1.1a11.3 11.3 0 0 0 5.2 5.2l1.1-1c.3-.3.8-.4 1.2-.2l2.4 1c.5.2.9.7.9 1.3v2.4c0 .8-.7 1.5-1.5 1.5A16 16 0 0 1 2.7 5c0-.8.7-1.5 1.5-1.5h2.4Z"/>',
  clock: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm.9 4.5v4.9l3.4 2-1 1.7-4.3-2.5V7.5h1.9Z"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.4 7v10.6h15.2V7L12 12.2Z"/>',
  search: '<path d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"/>',
  heart: '<path d="M12 20.4 3.9 12.3a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l1.1 1.1 1.1-1.1a4.9 4.9 0 0 1 7 7L12 20.4Z"/>',
  menu: '<path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z"/>',
  close: '<path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4 6.4 5Z"/>',
  arrowStart: '<path d="M10.6 5.4 12 6.8 7.8 11H19v2H7.8l4.2 4.2-1.4 1.4L4 12l6.6-6.6Z"/>',
  arrowEnd: '<path d="M13.4 5.4 12 6.8l4.2 4.2H5v2h11.2L12 17.2l1.4 1.4L20 12l-6.6-6.6Z"/>',
  chevronStart: '<path d="M14.7 6.3 16.1 7.7 11.8 12l4.3 4.3-1.4 1.4L8.9 12l5.8-5.7Z"/>',
  chevronEnd: '<path d="M9.3 6.3 7.9 7.7 12.2 12l-4.3 4.3 1.4 1.4L15.1 12 9.3 6.3Z"/>',
  up: '<path d="M12 4.6 19.4 12l-1.4 1.4L13 8.4V20h-2V8.4L6 13.4 4.6 12 12 4.6Z"/>',
  download: '<path d="M12 3v9.2l3.3-3.3 1.4 1.4L12 16.4 7.3 10.3l1.4-1.4L12 12.2V3h0ZM4 18h16v2H4v-2Z"/>',
  whatsappBig: '<path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Z"/>',
  wood: '<path d="M3 6h18v3H3V6Zm0 5h18v3H3v-3Zm0 5h18v2H3v-2Z"/>',
  mark: '<path d="M4 21v-9.2a8 8 0 0 1 16 0V21h-2.6v-9.2a5.4 5.4 0 0 0-10.8 0V21H4Zm3.4 0v-2.2h9.2V21H7.4Z"/>',
  foam: '<path d="M4 7h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm2 3v4h12v-4H6Z"/>',
  rubber: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 2.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Zm0 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>',
  fabric: '<path d="M4 4h16v2.5c-2 1-2 3.5 0 4.5v2c-2 1-2 3.5 0 4.5V20H4v-2.5c2-1 2-3.5 0-4.5v-2c2-1 2-3.5 0-4.5V4Z"/>',
  finish: '<path d="m12 2 2.6 6.3L21 9l-4.7 4.4L17.5 20 12 16.7 6.5 20l1.2-6.6L3 9l6.4-.7L12 2Z"/>',
  instagram: '<path d="M12 2c2.7 0 3 0 4.1.1 1.1 0 1.8.2 2.5.5.7.3 1.2.6 1.8 1.2.6.6.9 1.1 1.2 1.8.3.7.4 1.4.5 2.5C22 9.2 22 9.5 22 12s0 2.8-.1 3.9c0 1.1-.2 1.8-.5 2.5-.3.7-.6 1.2-1.2 1.8-.6.6-1.1.9-1.8 1.2-.7.3-1.4.4-2.5.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1.1 0-1.8-.2-2.5-.5-.7-.3-1.2-.6-1.8-1.2-.6-.6-.9-1.1-1.2-1.8-.3-.7-.4-1.4-.5-2.5C2 14.8 2 14.5 2 12s0-2.8.1-3.9c0-1.1.2-1.8.5-2.5.3-.7.6-1.2 1.2-1.8.6-.6 1.1-.9 1.8-1.2.7-.3 1.4-.4 2.5-.5C9 2 9.3 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm5.3-3.3a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/>',
  tiktok: '<path d="M16.5 2h-3v12.2a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V8.6a5.7 5.7 0 1 0 4.8 5.6V8.6c1 .9 2.3 1.4 3.8 1.5V7.2a4.3 4.3 0 0 1-3.8-4.2V2Z"/>',
  snapchat: '<path d="M12 3c2.6 0 4.4 1.9 4.4 4.5 0 .8-.1 1.6-.1 2 .4.2.9.2 1.3 0 .5-.2 1 0 1.1.4.2.5-.3.9-1 1.2-.6.3-1.1.5-1.2.9-.1.3 0 .6.2 1 .6 1.1 1.6 2 2.8 2.4.4.1.5.4.4.7-.2.6-1.3.9-2 1-.2 0-.3.1-.4.3-.1.4-.3.7-.7.7-.3 0-.7-.1-1.2-.1-.8 0-1.2.2-1.8.7-.6.5-1.2 1.1-2.4 1.1s-1.8-.6-2.4-1.1c-.6-.5-1-.7-1.8-.7-.5 0-.9.1-1.2.1-.4 0-.6-.3-.7-.7 0-.2-.2-.3-.4-.3-.7-.1-1.8-.4-2-1-.1-.3 0-.6.4-.7 1.2-.4 2.2-1.3 2.8-2.4.2-.4.3-.7.2-1-.1-.4-.6-.6-1.2-.9-.7-.3-1.2-.7-1-1.2.1-.4.6-.6 1.1-.4.4.2.9.2 1.3 0 0-.4-.1-1.2-.1-2C7.6 4.9 9.4 3 12 3Z"/>',
  arrowEndSmall: '<path d="M13.4 5.4 12 6.8l4.2 4.2H5v2h11.2L12 17.2l1.4 1.4L20 12l-6.6-6.6Z"/>',
  check: '<path d="m9.5 16.2-3.7-3.7L4.4 14l5.1 5.1L20.4 8.2 19 6.8 9.5 16.2Z"/>',
  rss: '<path d="M5 19a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm-2-8v2a8 8 0 0 1 8 8h2A10 10 0 0 0 3 11Zm0-5v2a13 13 0 0 1 13 13h2A15 15 0 0 0 3 6Z"/>'
};

export function icon(name, cls) {
  const body = ICONS[name] || "";
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"${cls ? ` class="${cls}"` : ""} fill="currentColor">${body}</svg>`;
}

export const BASE = process.env.BASE || "/dar-almajlis/";
export const ORIGIN = process.env.ORIGIN || "https://osamaatif33.github.io";

const IMG_V = "2";
export const url = (path = "") =>
  BASE + path + (path.startsWith("assets/img/") && /\.(webp|jpg|png|svg)$/.test(path) ? `?v=${IMG_V}` : "");
export const abs = (path = "") => ORIGIN + BASE + path;

/* ── الترويسة ───────────────────────────────────────────── */
export function header(active = "") {
  const navItems = [
    ["", "الرئيسية"],
    ["category/mens-majlis/", "مجالس"],
    ["category/sofas/", "كنب وصالات"],
    ["category/curtains/", "ستائر"],
    ["category/wall-art/", "لوحات"],
    ["about/", "من نحن"],
    ["contact/", "تواصل"]
  ];
  const nav = navItems.map(([href, label]) =>
    `<a href="${url(href)}"${active === href ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("");
  const mnav = navItems.map(([href, label]) =>
    `<a href="${url(href)}">${label}<span>${icon("arrowEndSmall")}</span></a>`
  ).join("");

  return `
<div class="topbar">
  <div class="wrap">
    <div class="topbar__row">
      <a class="topbar__item" href="tel:${brand.phone}">${icon("phone")}<span dir="ltr">${brand.phone}</span></a>
      <span class="topbar__item topbar__row--extra">${icon("pin")}${brand.address}</span>
    </div>
    <div class="topbar__row topbar__row--extra">
      <span class="topbar__item">${icon("clock")}${brand.hours}</span>
    </div>
  </div>
</div>
<header class="head">
  <div class="wrap">
    <a class="brand" href="${url()}" aria-label="${brand.name} — الصفحة الرئيسية">
      <span class="brand__mark">${icon("mark")}</span>
      <span class="brand__text"><span class="brand__name">${brand.name}</span><span class="brand__latin">${brand.latin}</span></span>
    </a>
    <nav class="nav" aria-label="التنقل الرئيسي">${nav}</nav>
    <div class="head__tools">
      <button class="icon-btn" type="button" data-open="sheet-search" aria-label="ابحث في المنتجات">${icon("search")}</button>
      <button class="icon-btn" type="button" data-open="sheet-favs" aria-label="المفضلة">
        ${icon("heart")}<span class="icon-btn__count" data-fav-count>0</span>
      </button>
      <a class="btn btn--solid btn--sm head__cta" href="${url("contact/")}">اطلب عرض سعر</a>
      <button class="icon-btn burger" type="button" data-nav-open aria-expanded="false" aria-controls="mnav" aria-label="القائمة">${icon("menu")}</button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav">
  <div class="mnav__top">
    <span class="brand"><span class="brand__text"><span class="brand__name">${brand.name}</span><span class="brand__latin">${brand.latin}</span></span></span>
    <button class="icon-btn" type="button" data-nav-close aria-label="إغلاق القائمة">${icon("close")}</button>
  </div>
  <nav class="mnav__list" aria-label="قائمة الجوال">${mnav}</nav>
  <div class="mnav__foot">
    <a class="btn btn--solid btn--block" href="https://wa.me/${brand.whatsapp}">${icon("wa")} واتساب الورشة</a>
    <a class="btn btn--ghost btn--block" href="tel:${brand.phone}">${icon("phone")} <span dir="ltr">${brand.phone}</span></a>
  </div>
</div>`;
}

/* ── التذييل ────────────────────────────────────────────── */
export function footer() {
  const cats = categories.map(c => `<li><a href="${url("category/" + c.slug + "/")}">${c.name}</a></li>`).join("");
  return `
<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div>
        <span class="brand"><span class="brand__mark">${icon("mark")}</span><span class="brand__text"><span class="brand__name">${brand.name}</span><span class="brand__latin">${brand.latin}</span></span></span>
        <p class="foot__about">${brand.desc} نعمل داخل ورشتنا في ${brand.city}، ونفصّل على مقاس المكان والذوق.</p>
      </div>
      <div>
        <h3>الأقسام</h3>
        <ul>${cats}</ul>
      </div>
      <div>
        <h3>الموقع</h3>
        <ul>
          <li><a href="${url("about/")}">من نحن</a></li>
          <li><a href="${url("contact/")}">تواصل معنا</a></li>
          <li><a href="${url("contact/#quote")}">اطلب عرض سعر</a></li>
          <li><a href="${url("catalogs/")}">الكتالوجات</a></li>
        </ul>
      </div>
      <div>
        <h3>تواصل</h3>
        <div class="foot__contact">
          <div>${icon("phone")}<a href="tel:${brand.phone}" dir="ltr">${brand.phone}</a></div>
          <div>${icon("pin")}<span>${brand.address}</span></div>
          <div>${icon("clock")}<span>${brand.hours}</span></div>
          <div>${icon("mail")}<a href="mailto:${brand.email}">${brand.email}</a></div>
        </div>
      </div>
    </div>
    <div class="foot__bottom">
      <span>© ${new Date().getFullYear()} ${brand.name}. جميع الحقوق محفوظة.</span>
      <span class="foot__demo">نموذج تجريبي — الأسماء والأرقام والصور للعرض فقط.</span>
    </div>
  </div>
</footer>
<div class="float float--wa">
  <a class="float__btn float__btn--wa" href="https://wa.me/${brand.whatsapp}" aria-label="تواصل على واتساب">${icon("whatsappBig")}</a>
</div>
<div class="float float--top">
  <button class="float__btn float__btn--top" type="button" aria-label="أعلى الصفحة">${icon("up")}</button>
</div>`;
}

/* ── نوافذ البحث والمفضلة ───────────────────────────────── */
export function sheets() {
  const catChips = categories.map(c => `<button class="chip" type="button" data-scat="${c.name}" aria-pressed="false">${c.name}</button>`).join("");
  return `
<div class="sheet" id="sheet-search" role="dialog" aria-modal="true" aria-label="البحث في المنتجات">
  <div class="sheet__panel">
    <div class="sheet__head">
      ${icon("search")}
      <input class="sheet__input" type="search" placeholder="ابحث: مجلس، كنب، ستائر، حرف L…" aria-label="كلمة البحث" autocomplete="off">
      <button class="sheet__close" type="button" data-close aria-label="إغلاق البحث">${icon("close")}</button>
    </div>
    <div class="sheet__filters">
      ${catChips}
      <button class="chip" type="button" data-sstyle="مودرن" aria-pressed="false">مودرن</button>
      <button class="chip" type="button" data-sstyle="كلاسيك" aria-pressed="false">كلاسيك</button>
    </div>
    <div class="sheet__body" data-search-list></div>
  </div>
</div>
<div class="sheet" id="sheet-favs" role="dialog" aria-modal="true" aria-label="المفضلة">
  <div class="sheet__panel">
    <div class="sheet__head">
      ${icon("heart")}
      <strong style="flex:1;font-size:var(--f-lg)">المفضلة</strong>
      <button class="sheet__close" type="button" data-close aria-label="إغلاق المفضلة">${icon("close")}</button>
    </div>
    <div class="sheet__body" data-fav-list></div>
  </div>
</div>`;
}

/* ── بطاقة منتج ─────────────────────────────────────────── */
export function card(p, catName) {
  return `
<article class="card rv" data-style="${p.style}">
  <a class="card__media" href="${url("products/" + p.slug + "/")}" aria-label="${p.name}">
    <img src="${url("assets/img/" + p.imgs[0] + "-sm.webp")}" alt="${p.name}" width="550" height="412" loading="lazy" decoding="async">
    <span class="card__tag">${p.style}</span>
  </a>
  <button class="save" type="button" data-fav="${p.slug}" data-fav-name="${p.name}" aria-label="أضف إلى المفضلة: ${p.name}" aria-pressed="false">${icon("heart")}</button>
  <div class="card__body">
    <span class="card__cat">${catName}</span>
    <h3 class="card__name"><a href="${url("products/" + p.slug + "/")}">${p.name}</a></h3>
    <a class="card__ask" href="${url("products/" + p.slug + "/")}">${icon("wa")} اطلب عرض سعر</a>
  </div>
</article>`;
}
