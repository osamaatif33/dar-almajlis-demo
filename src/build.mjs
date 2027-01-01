// مولد الموقع: يبني صفحات HTML ثابتة في out/
import fs from "node:fs";
import path from "node:path";
import { brand, categories, products, materials, steps, faqs, catalogs, trust } from "./data.mjs";
import { header, footer, sheets, card, icon, url, abs, BASE, ORIGIN } from "./partials.mjs";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, "..", "docs");
const ASSET_V = Date.now().toString(36);
const catBySlug = Object.fromEntries(categories.map(c => [c.slug, c]));
const catName = s => (catBySlug[s] ? catBySlug[s].name : "");

function rmrf(dir) { fs.rmSync(dir, { recursive: true, force: true }); }
function write(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

/* ── الصفحة ─────────────────────────────────────────────── */
function page({ title, desc, body, canonical = "", jsonld = null, active = "", bodyClass = "" }) {
  const fullTitle = title ? `${title} | ${brand.name}` : `${brand.name} — ${brand.tagline}`;
  const canonicalUrl = abs(canonical);
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${fullTitle}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonicalUrl}">
<meta name="theme-color" content="#1e3a32">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_SA">
<meta property="og:site_name" content="${brand.name}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${abs("assets/img/hero-1.webp")}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${url("assets/fonts/alexandria-arabic-400.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${url("assets/css/app.css")}?v=${ASSET_V}">
<link rel="icon" href="${url("assets/img/favicon.svg")}" type="image/svg+xml">
<script src="${url("assets/js/app.js")}?v=${ASSET_V}" defer></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">انتقل إلى المحتوى</a>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${sheets()}
<script>
window.DM_PRODUCTS=${JSON.stringify(Object.fromEntries(products.map(p => [p.slug, { name: p.name, cat: catName(p.cat), img: p.imgs[0] }])))};
window.DM_SEARCH=${JSON.stringify(products.map(p => ({ slug: p.slug, name: p.name, cat: catName(p.cat), style: p.style, tag: p.tagline, img: p.imgs[0], words: p.desc.slice(0, 90) })))};
</script>
</body>
</html>`;
}

/* ── مكوّنات الصفحة الرئيسية ────────────────────────────── */
const heroSlides = [
  { img: "hero-1", kicker: "تفصيل على المقاس", title: "مجالس تُفصَّل على مقاس بيتك، لا العكس", text: "من قياس الجدار إلى آخر خيط في التنجيد: كل قطعة تُصنع داخل ورشتنا في الرياض، بخامات درجة أولى وضمان خمس سنوات.", cta: ["اطلب عرض سعر", "contact/"], alt: "مجلس رجال فاخر بزخرفة كلاسيكية" },
  { img: "hero-2", kicker: "خامات مختارة", title: "خشب زان وسويد وإسفنج درجة أولى", text: "نعرض عليك عيّنات الأقمشة وألوان الخشب ودرجة الإسفنج قبل التنفيذ، وتشوف المواصفات كاملة في عرض السعر.", cta: ["شوف الأقسام", "category/sofas/"], alt: "صالة معيشة بأطقم كنب مودرن" },
  { img: "hero-3", kicker: "ستائر ولوحات", title: "الجدار الأخير هو اللي يكمّل الشكل", text: "ستائر طبقتين وويفي ولوحات مجسمة تُفصَّل على مقاس النافذة أو الجدار، بنفس خامات المجلس.", cta: ["ستائر ولوحات", "category/curtains/"], alt: "ستائر ولوحات جدارية في مجلس" },
  { img: "hero-4", kicker: "من الورشة", title: "٢٥ إلى ٣٠ يوم عمل، وموعد تسليم مكتوب", text: "خطوات واضحة من الطلب للتسليم، وفحص جودة قبل التغليف. التوصيل والتركيب داخل الرياض.", cta: ["مراحل التنفيذ", "about/"], alt: "ورشة تفصيل مجالس وكنب" }
];

function heroSection() {
  const slides = heroSlides.map((s, i) => `
    <div class="hero__slide${i === 0 ? " is-on" : ""}" role="group" aria-roledescription="شريحة" aria-label="${i + 1} من ${heroSlides.length}"${i > 0 ? ' aria-hidden="true"' : ""}>
      <div class="hero__media">
        <img src="${url(`assets/img/${s.img}.webp`)}" srcset="${url(`assets/img/${s.img}-sm.webp`)} 900w, ${url(`assets/img/${s.img}.webp`)} 1800w" sizes="100vw" alt="${s.alt}" width="1800" height="1012"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">
      </div>
      <div class="hero__inner wrap">
        <span class="eyebrow hero__kicker">${s.kicker}</span>
        <h1 class="hero__title">${s.title}</h1>
        <p class="hero__text">${s.text}</p>
        <div class="hero__actions">
          <a class="btn btn--accent" href="${url(s.cta[1])}">${s.cta[0]} ${icon("arrowStart")}</a>
          <a class="btn btn--light" href="https://wa.me/${brand.whatsapp}">${icon("wa")} واتساب الورشة</a>
        </div>
      </div>
    </div>`).join("");

  const dots = heroSlides.map((s, i) => `
    <button class="hero__dot${i === 0 ? " is-on" : ""}" type="button" role="tab" aria-selected="${i === 0}" aria-label="الشريحة ${i + 1}"><span></span>0${i + 1}</button>`).join("");

  return `
<section class="hero" data-hero aria-roledescription="عرض شرائح">
  <div class="hero__slides">${slides}</div>
  <div class="wrap">
    <div class="hero__bar">
      <div class="hero__dots" role="tablist" aria-label="شرائح العرض">${dots}</div>
      <div class="hero__nav">
        <button class="hero__arrow" type="button" data-hero-dir="-1" aria-label="السابق">${icon("chevronEnd")}</button>
        <button class="hero__arrow" type="button" data-hero-dir="1" aria-label="التالي">${icon("chevronStart")}</button>
      </div>
    </div>
  </div>
</section>`;
}

function trustSection() {
  return `<section class="trust"><div class="wrap"><div class="trust__grid">
  ${trust.map(t => `<div class="trust__item"><span class="trust__num">${t.num}</span><span class="trust__label">${t.label}</span></div>`).join("")}
</div></div></section>`;
}

function catsSection() {
  const tiles = categories.map(c => {
    const n = products.filter(p => p.cat === c.slug).length;
    return `<a class="cat rv" href="${url("category/" + c.slug + "/")}">
      <img src="${url("assets/img/" + c.img + ".webp")}" srcset="${url("assets/img/" + c.img + "-sm.webp")} 410w, ${url("assets/img/" + c.img + ".webp")} 820w" sizes="(max-width: 760px) 50vw, 30vw" alt="${c.name}" width="820" height="1025" loading="lazy" decoding="async">
      <span class="cat__go">${icon("arrowStart")}</span>
      <span class="cat__body"><span class="cat__name">${c.name}</span><span class="cat__meta">${n} قطعة · ${c.blurb}</span></span>
    </a>`;
  }).join("");
  return `<section class="sec" id="categories"><div class="wrap">
    <div class="sec-head rv"><div><span class="eyebrow">الأقسام</span><h2>ابدأ من نوع القطعة</h2><p>ستة أقسام تغطي المجلس كامل: من الجلسة نفسها إلى الستارة واللوحة على الجدار.</p></div>
    <a class="btn btn--ghost btn--sm" href="${url("category/mens-majlis/")}">كل المنتجات ${icon("arrowStart")}</a></div>
    <div class="cats">${tiles}</div>
  </div></section>`;
}

function railSection() {
  const groups = [
    { key: "all", label: "الكل", items: products },
    { key: "majlis", label: "مجالس", items: products.filter(p => ["mens-majlis", "womens-majlis"].includes(p.cat)) },
    { key: "sofas", label: "كنب وصالات", items: products.filter(p => ["sofas", "living-rooms"].includes(p.cat)) },
    { key: "soft", label: "ستائر ولوحات", items: products.filter(p => ["curtains", "wall-art"].includes(p.cat)) }
  ];
  const tabs = groups.map((g, i) => `<button class="chip${i === 0 ? " is-on" : ""}" type="button" role="tab" data-tab="${g.key}" aria-pressed="${i === 0 ? "true" : "false"}">${g.label}</button>`).join("");
  const panels = groups.map((g, i) => `
    <div class="rail__panel" data-panel="${g.key}"${i === 0 ? "" : " hidden"}>
      <div class="rail__track">${g.items.map(p => card(p, catName(p.cat))).join("")}</div>
    </div>`).join("");
  return `<section class="sec sec--bg" id="products"><div class="wrap">
    <div class="sec-head rv"><div><span class="eyebrow">المنتجات</span><h2>أحدث ما خرج من الورشة</h2><p>كل قطعة تُفصَّل بعد اعتماد المقاسات. اضغط على أي منتج تشوف مواصفاته كاملة وتطلب عرض سعر.</p></div></div>
    <div class="rail__bar">
      <div class="rail__tabs" role="tablist" aria-label="تصفية المنتجات">${tabs}</div>
      <div class="rail__nav">
        <button type="button" data-rail-dir="-1" aria-label="السابق">${icon("chevronEnd")}</button>
        <button type="button" data-rail-dir="1" aria-label="التالي">${icon("chevronStart")}</button>
      </div>
    </div>
    <div data-rail>${panels}</div>
  </div></section>`;
}

function plannerSection() {
  return `<section class="sec" id="planner"><div class="wrap">
    <div class="planner rv">
      <div class="wrap">
        <div class="planner__grid" data-planner data-wa="${brand.whatsapp}">
          <div>
            <span class="eyebrow" style="color:var(--accent-soft)">مخطط المقاسات</span>
            <h2>قِس جدارك، وشوف الشكل قبل ما تطلب</h2>
            <p class="lead">حرّك المؤشرات على طول الجدران، ونرسم لك توزيع الجلسات ونحسب عددها التقديري. تقدر تبعت النتيجة على واتساب بضغطة.</p>
            <div class="planner__form">
              <div class="field">
                <div class="field__top"><label for="plan-a">طول الجدار الأول</label><span class="field__val" data-out-a>٤٠٠ سم</span></div>
                <input id="plan-a" type="range" min="200" max="700" step="10" value="400" data-plan-a>
              </div>
              <div class="field">
                <div class="field__top"><label for="plan-b">طول الجدار الثاني</label><span class="field__val" data-out-b>٣٠٠ سم</span></div>
                <input id="plan-b" type="range" min="200" max="700" step="10" value="300" data-plan-b>
              </div>
              <div class="field">
                <div class="field__top"><label for="plan-type">شكل الجلسة</label></div>
                <select id="plan-type" data-plan-type class="chip" style="min-height:var(--tap);width:100%;padding:10px 14px;background:rgba(255,255,255,.06);color:#fff;border-color:rgba(255,255,255,.24)">
                  <option value="l" style="color:#191613">مجلس حرف L (زاوية)</option>
                  <option value="line" style="color:#191613">مجلس متصل بجدار واحد</option>
                  <option value="split" style="color:#191613">قطع منفصلة على جدارين</option>
                </select>
              </div>
              <div class="planner__actions">
                <a class="btn btn--accent" data-plan-send href="https://wa.me/${brand.whatsapp}">${icon("wa")} ابعت المخطط واتساب</a>
              </div>
              <p class="planner__note">الحساب تقديري. المقاس النهائي يتأكد بزيارة أو بقياس دقيق منك.</p>
            </div>
          </div>
          <div class="planner__board">
            <svg class="planner__svg" data-plan-svg viewBox="0 0 320 240" role="img" aria-label="مخطط تقريبي لتوزيع الجلسات"></svg>
            <div class="planner__sum" data-plan-sum></div>
          </div>
        </div>
      </div>
    </div>
  </div></section>`;
}

function materialsSection() {
  return `<section class="sec sec--bg" id="materials"><div class="wrap">
    <div class="sec-head rv"><div><span class="eyebrow">الخامات</span><h2>المواصفات كاملة قبل التنفيذ</h2><p>نوع الخشب، القماش، درجة الإسفنج، والألوان: كلها مكتوبة في عرض السعر قبل ما نبدأ.</p></div></div>
    <div class="mats">${materials.map(m => `<div class="mat rv"><span class="mat__icon">${icon(m.icon)}</span><h3>${m.name}</h3><p>${m.text}</p></div>`).join("")}</div>
  </div></section>`;
}

function stepsSection() {
  return `<section class="sec" id="steps"><div class="wrap">
    <div class="sec-head rv"><div><span class="eyebrow">كيف نعمل</span><h2>مراحل تنفيذ الطلب</h2><p>ثماني مراحل من أول رسالة واتساب لحد التركيب في بيتك.</p></div></div>
    <div class="steps">${steps.map(s => `<div class="step rv"><h3>${s.name}</h3><p>${s.text}</p></div>`).join("")}</div>
  </div></section>`;
}

function faqSection(items = faqs, title = "قبل أن تطلب… إجابات أسئلتك") {
  return `<section class="sec sec--bg" id="faq"><div class="wrap"><div class="faq">
    <div class="rv"><span class="eyebrow">أسئلة متكررة</span><h2 style="font-size:var(--f-2xl);margin-block:8px 10px">${title}</h2>
      <p style="color:var(--muted);font-size:var(--f-sm)">لو سؤالك مش هنا، ابعته على واتساب ونرد عليه بنفس اليوم.</p>
      <a class="btn btn--ghost btn--sm" style="margin-block-start:16px" href="https://wa.me/${brand.whatsapp}">${icon("wa")} اسأل على واتساب</a>
    </div>
    <div class="faq__list rv">${items.map(f => `<details class="faq__item"><summary class="faq__q">${f.q} ${icon("finish")}</summary><div class="faq__a">${f.a}</div></details>`).join("")}</div>
  </div></div></section>`;
}

function ctaBand() {
  return `<section class="sec sec--tight"><div class="wrap"><div class="cta-band rv"><div class="wrap">
    <span class="eyebrow" style="color:var(--accent-soft)">عرض سعر مجاني</span>
    <h2>ابعت مقاس المكان، ونرجع لك بعرض سعر مكتوب</h2>
    <p>صورة للمكان أو مقاس الجدار تكفي. نرد خلال يوم عمل بعرض فيه الخامات والمقاسات والمدة والسعر، وما يبدأ التنفيذ قبل اعتمادك.</p>
    <div class="cta-band__actions">
      <a class="btn btn--accent" href="https://wa.me/${brand.whatsapp}">${icon("wa")} اطلب عرض سعر واتساب</a>
      <a class="btn btn--light" href="${url("contact/#quote")}">نموذج الطلب ${icon("arrowStart")}</a>
    </div>
    <p class="cta-band__note">التوصيل والتركيب داخل الرياض · مدة التنفيذ ${brand.delivery}</p>
  </div></div></div></section>`;
}

function catalogsSection() {
  return `<section class="sec sec--tight" id="catalogs"><div class="wrap">
    <div class="sec-head rv"><div><span class="eyebrow">الكتالوجات</span><h2>حمّل الكتالوج واتفرج براحتك</h2></div>
      <a class="btn btn--ghost btn--sm" href="${url("catalogs/")}">كل الكتالوجات ${icon("arrowStart")}</a></div>
    <div class="files">${catalogs.map(c => `<a class="file rv" href="${url("assets/catalogs/" + c.file)}">
      <span class="file__pic"><img src="${url("assets/img/" + c.img + "-sm.webp")}" alt="" width="410" height="512" loading="lazy"></span>
      <span><h3>${c.name}</h3><span>PDF · ${c.pages}</span><span class="file__go">${icon("download")} تحميل</span></span>
    </a>`).join("")}</div>
  </div></section>`;
}

/* ── الصفحة الرئيسية ────────────────────────────────────── */
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FurnitureStore",
      "@id": abs("#store"),
      name: brand.name,
      url: abs(),
      image: abs("assets/img/hero-1.webp"),
      description: brand.desc,
      telephone: "+" + brand.phoneIntl,
      priceRange: "SAR",
      address: { "@type": "PostalAddress", addressLocality: brand.city, addressCountry: "SA", streetAddress: brand.address },
      openingHours: "Mo-Su 16:00-22:30",
      areaServed: "SA"
    },
    { "@type": "WebSite", "@id": abs("#site"), url: abs(), name: brand.name, inLanguage: "ar", publisher: { "@id": abs("#store") } }
  ]
};

const home = page({
  title: "",
  desc: "تفصيل مجالس وكنب وستائر ولوحات على المقاس في الرياض. خامات درجة أولى، ضمان ٥ سنوات، وتوصيل وتركيب. اطلب عرض سعر على واتساب.",
  canonical: "",
  jsonld: homeJsonLd,
  body: heroSection() + trustSection() + catsSection() + railSection() + plannerSection() +
        materialsSection() + stepsSection() + faqSection() + ctaBand() + catalogsSection()
});

/* ── صفحة قسم ───────────────────────────────────────────── */
function categoryPage(cat) {
  const items = products.filter(p => p.cat === cat.slug);
  const styles = [...new Set(items.map(p => p.style))];
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: abs() },
      { "@type": "ListItem", position: 2, name: cat.name, item: abs(`category/${cat.slug}/`) }
    ]
  };
  const body = `
<section class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="مسار التنقل"><a href="${url()}">الرئيسية</a> ${icon("chevronStart")} <span>${cat.name}</span></nav>
  <h1>${cat.name}</h1>
  <p>${cat.blurb} كل قطعة تُفصَّل بعد اعتماد المقاسات، والسعر يُحدَّد على المقاس والخامة.</p>
</div></section>
<section class="sec" style="padding-block-start:var(--s6)"><div class="wrap">
  <div class="sec-head"><div class="count"><span data-count>${items.length}</span> قطعة في هذا القسم</div>
    <a class="btn btn--ghost btn--sm" href="https://wa.me/${brand.whatsapp}">${icon("wa")} استفسر عن قطعة</a></div>
  <div class="facets" data-facets="#cat-grid" role="group" aria-label="تصفية بالطراز">
    <button class="chip" type="button" data-facet="" aria-pressed="true">الكل</button>
    ${styles.map(s => `<button class="chip" type="button" data-facet="${s}" aria-pressed="false">${s}</button>`).join("")}
  </div>
  <div class="grid" id="cat-grid">${items.map(p => card(p, cat.name)).join("")}</div>
  <div class="empty" data-empty hidden>لا توجد قطع بالطراز المختار. جرّب «الكل».</div>
</div></section>
${plannerSection()}
${ctaBand()}`;

  return page({
    title: cat.name,
    desc: `${cat.blurb} تصفح ${items.length} قطعة من ${cat.name} في ${brand.name}، واطلب عرض سعر على واتساب.`,
    canonical: `category/${cat.slug}/`,
    active: `category/${cat.slug}/`,
    jsonld,
    body
  });
}

/* ── صفحة منتج ──────────────────────────────────────────── */
function productPage(p) {
  const cat = catBySlug[p.cat];
  const related = products.filter(x => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);
  const SPEC_ORDER = ["الطراز", "الخشب", "الإسفنج", "الحشو", "المطاط", "القماش", "الخامة", "التصنيع", "التشطيب", "الضمان", "التركيب", "مثال المقاسات"];
  const specKeys = Object.keys(p.spec).sort((a, b) => {
    const ia = SPEC_ORDER.indexOf(a), ib = SPEC_ORDER.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  const specRows = specKeys.map(k => `<div class="specs__row"><dt>${k}</dt><dd>${p.spec[k]}</dd></div>`).join("");
  const waText = encodeURIComponent(`السلام عليكم، أبغى عرض سعر لـ: ${p.name}\n(${cat.name}) — من الموقع.`);
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.name,
        description: p.desc,
        image: [abs(`assets/img/${p.imgs[0]}.webp`), abs(`assets/img/${p.imgs[1]}.webp`)],
        brand: { "@type": "Brand", name: brand.name },
        category: cat.name,
        material: p.spec["الخشب"] || p.spec["القماش"] || p.spec["الخامة"],
        offers: { "@type": "Offer", availability: "https://schema.org/MadeToOrder", priceCurrency: "SAR", url: abs(`products/${p.slug}/`), seller: { "@type": "Organization", name: brand.name } }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: abs() },
          { "@type": "ListItem", position: 2, name: cat.name, item: abs(`category/${cat.slug}/`) },
          { "@type": "ListItem", position: 3, name: p.name, item: abs(`products/${p.slug}/`) }
        ]
      }
    ]
  };
  const body = `
<section><div class="wrap">
  <nav class="crumbs" style="padding-block:16px" aria-label="مسار التنقل">
    <a href="${url()}">الرئيسية</a> ${icon("chevronStart")}
    <a href="${url("category/" + cat.slug + "/")}">${cat.name}</a> ${icon("chevronStart")}
    <span>${p.name}</span>
  </nav>
  <div class="product">
    <div class="gallery" data-gallery>
      <div class="gallery__main"><img src="${url("assets/img/" + p.imgs[0] + ".webp")}" alt="${p.name}" width="1100" height="825" fetchpriority="high" decoding="async"></div>
      <div class="gallery__thumbs">
        ${p.imgs.map((im, i) => `<button class="gallery__thumb" type="button" data-thumb data-full="${url("assets/img/" + im + ".webp")}" aria-pressed="${i === 0}" aria-label="صورة ${i + 1}">
          <img src="${url("assets/img/" + im + "-sm.webp")}" alt="" width="550" height="412" loading="lazy"></button>`).join("")}
      </div>
    </div>
    <div class="p-info">
      <span class="eyebrow">${cat.name} · ${p.style}</span>
      <h1>${p.name}</h1>
      <p class="lead">${p.tagline}</p>
      <p style="color:var(--ink-2);font-size:var(--f-sm)">${p.desc}</p>
      <div class="p-actions">
        <a class="btn btn--accent" href="https://wa.me/${brand.whatsapp}?text=${waText}">${icon("wa")} اطلب عرض سعر</a>
        <button class="btn btn--ghost" type="button" data-fav="${p.slug}" data-fav-name="${p.name}" aria-pressed="false">${icon("heart")} أضف للمفضلة</button>
      </div>
      <dl class="specs">${specRows}</dl>
      <div class="options">${p.options.map(o => `<div class="option"><h3>${o.title}</h3><p>${o.text}</p></div>`).join("")}</div>
      <p class="form__note">السعر يُحدَّد على المقاس والخامة وعدد القطع، ويُرسل في عرض مكتوب قبل التنفيذ. مدة التنفيذ ${brand.delivery}.</p>
    </div>
  </div>
</div></section>
${faqSection(p.faq, "أسئلة عن هذه القطعة")}
<section class="sec sec--tight"><div class="wrap">
  <div class="sec-head rv"><div><span class="eyebrow">من نفس القسم</span><h2>قطعة قريبة من اختيارك</h2></div>
    <a class="btn btn--ghost btn--sm" href="${url("category/" + cat.slug + "/")}">كل ${cat.name} ${icon("arrowStart")}</a></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${related.map(r => card(r, cat.name)).join("")}</div>
</div></section>
${ctaBand()}`;

  return page({
    title: p.name,
    desc: `${p.tagline} ${cat.name} من ${brand.name} — تفصيل على المقاس، خامات درجة أولى، وضمان ٥ سنوات. اطلب عرض سعر.`,
    canonical: `products/${p.slug}/`,
    jsonld,
    body
  });
}

/* ── من نحن ─────────────────────────────────────────────── */
const about = page({
  title: "من نحن",
  desc: "دار المجلس: ورشة تفصيل مجالس وكنب وستائر في الرياض، نعمل على المقاس وبخامات درجة أولى منذ أكثر من ١٤ سنة.",
  canonical: "about/",
  active: "about/",
  body: `
<section class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="مسار التنقل"><a href="${url()}">الرئيسية</a> ${icon("chevronStart")} <span>من نحن</span></nav>
  <h1>ورشة تُفصّل المجلس على مقاس البيت</h1>
  <p>من ${brand.years} ونحن نعمل على قاعدة واحدة: لا نفرض عليك عدداً ثابتاً من القطع، بل نفصّل المقاس النهائي حسب أبعاد مجلسك.</p>
</div></section>
<section class="sec"><div class="wrap"><div class="about">
  <div class="about__media rv">
    <img src="${url("assets/img/about-1.webp")}" alt="ورشة دار المجلس — نجارة وتنجيد" width="1200" height="800" loading="lazy">
    <img src="${url("assets/img/about-2.webp")}" alt="تفاصيل قماش وخشب داخل الورشة" width="1200" height="800" loading="lazy">
  </div>
  <div class="prose rv">
    <span class="eyebrow">قصتنا</span>
    <h2>بدأنا من قطعة واحدة</h2>
    <p>بدأت الورشة بمجلس واحد لجار، ثم صار العمل على مقاس المكان هو الأساس: نقيس الجدار، ونرسم التوزيع، ونختار الخشب والقماش مع العميل، وبعدها فقط يبدأ التصنيع.</p>
    <p>كل قطعة تُصنع داخل ورشتنا في ${brand.city}: نجارة، ثم تنجيد، ثم فحص جودة قبل التغليف. لا نستلم قطعة جاهزة ونضع عليها اسمنا.</p>
    <blockquote class="quote-mark">مجلسك يحدد الشكل والتصميم، وليس العكس. هذا ما نبدأ به كل طلب.</blockquote>
    <h2>الضمان ودعم ما بعد البيع</h2>
    <p>ضمان خمس سنوات على الإسفنج والهيكل، وزيارة صيانة مجانية خلال السنة الأولى داخل الرياض لأي شد أو تنجيد يحتاج ضبطاً.</p>
  </div>
</div></div></section>
${trustSection()}
${materialsSection()}
${stepsSection()}
${ctaBand()}`
});

/* ── تواصل ──────────────────────────────────────────────── */
const productOptions = categories.map(c => `<option value="${c.slug}">${c.name}</option>`).join("");
const contact = page({
  title: "تواصل معنا",
  desc: "تواصل مع دار المجلس على واتساب أو الهاتف، أو اطلب عرض سعر بنموذج سريع. الرياض — من ٤ عصراً إلى ١٠:٣٠ مساءً.",
  canonical: "contact/",
  active: "contact/",
  body: `
<section class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="مسار التنقل"><a href="${url()}">الرئيسية</a> ${icon("chevronStart")} <span>تواصل معنا</span></nav>
  <h1>تواصل معنا</h1>
  <p>أسرع طريق هو واتساب: ابعث صورة المكان أو مقاس الجدار، ونرد بعرض سعر مكتوب خلال يوم عمل.</p>
</div></section>
<section><div class="wrap"><div class="contact">
  <div class="rv">
    <div class="channels">
      <a class="channel" href="https://wa.me/${brand.whatsapp}">
        <span class="channel__icon">${icon("wa")}</span>
        <span><b>واتساب الورشة</b><span dir="ltr">+${brand.phoneIntl}</span></span>
      </a>
      <a class="channel" href="tel:${brand.phone}">
        <span class="channel__icon">${icon("phone")}</span>
        <span><b>اتصال مباشر</b><span dir="ltr">${brand.phone}</span></span>
      </a>
      <a class="channel" href="mailto:${brand.email}">
        <span class="channel__icon">${icon("mail")}</span>
        <span><b>البريد</b><span>${brand.email}</span></span>
      </a>
      <a class="channel" href="https://instagram.com/">
        <span class="channel__icon">${icon("instagram")}</span>
        <span><b>إنستجرام</b><span>صور جديدة من الورشة كل أسبوع</span></span>
      </a>
    </div>
    <div class="info-list">
      <div>${icon("pin")}<span>${brand.address}</span></div>
      <div>${icon("clock")}<span>${brand.hours} — الجمعة بعد الصلاة</span></div>
      <div>${icon("check")}<span>التوصيل والتركيب داخل الرياض · مدة التنفيذ ${brand.delivery}</span></div>
    </div>
  </div>
  <div class="rv" id="quote">
    <div style="background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-lg);padding:clamp(18px,3vw,28px)">
      <h2 style="font-size:var(--f-xl)">اطلب عرض سعر</h2>
      <p style="color:var(--muted);font-size:var(--f-sm);margin-block:6px 18px">املأ الحقول، والرسالة تجهز تلقائياً على واتساب — بدون تسجيل ولا انتظار.</p>
      <form class="form" data-quote data-wa="${brand.whatsapp}" novalidate>
        <div class="form__grid">
          <div class="field">
            <label for="q-name">الاسم</label>
            <input id="q-name" type="text" data-f="name" autocomplete="name" placeholder="اسمك الكريم" required>
            <span class="form__err" data-err="name"></span>
          </div>
          <div class="field">
            <label for="q-phone">رقم الجوال</label>
            <input id="q-phone" type="tel" data-f="phone" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="05xxxxxxxx" required>
            <span class="form__err" data-err="phone"></span>
          </div>
        </div>
        <div class="form__grid">
          <div class="field">
            <label for="q-prod">نوع القطعة</label>
            <select id="q-prod" data-f="prod" required>
              <option value="">اختر القسم</option>
              ${productOptions}
            </select>
            <span class="form__err" data-err="prod"></span>
          </div>
          <div class="field">
            <label for="q-size">المقاس</label>
            <input id="q-size" type="text" data-f="size" maxlength="120" placeholder="مثال: جدار ٥ × ٤ م">
          </div>
        </div>
        <div class="form__grid">
          <div class="field">
            <label for="q-pieces">التكوين</label>
            <input id="q-pieces" type="text" data-f="pieces" maxlength="120" placeholder="مثال: متصل حرف L">
          </div>
          <div class="field">
            <label for="q-fabric">القماش أو اللون</label>
            <input id="q-fabric" type="text" data-f="fabric" maxlength="120" placeholder="مثال: بيج مخمل">
          </div>
        </div>
        <div class="field">
          <label for="q-notes">تفاصيل إضافية</label>
          <textarea id="q-notes" data-f="notes" maxlength="500" placeholder="أي تفاصيل: تصميم معين، ألوان الوسائد، طاولات مرافقة…"></textarea>
        </div>
        <div class="form__ok" data-quote-ok hidden></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <button class="btn btn--solid" type="submit">${icon("wa")} جهّز الرسالة واتساب</button>
          <span class="form__note">ما يُرسل شيء من الموقع — الرسالة تُفتح في واتساب عندك.</span>
        </div>
      </form>
    </div>
  </div>
</div></div></section>
${faqSection()}
${ctaBand()}`
});

/* ── الكتالوجات ─────────────────────────────────────────── */
const catalogsPage = page({
  title: "الكتالوجات",
  desc: "حمّل كتالوجات دار المجلس للمجالس والكنب والستائر بصيغة PDF.",
  canonical: "catalogs/",
  body: `
<section class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="مسار التنقل"><a href="${url()}">الرئيسية</a> ${icon("chevronStart")} <span>الكتالوجات</span></nav>
  <h1>الكتالوجات</h1>
  <p>ثلاثة كتالوجات مختصرة: المجالس، الكنب، والستائر. كل كتالوج فيه صور ومقاسات وأسماء الخامات.</p>
</div></section>
<section class="sec"><div class="wrap"><div class="files">
  ${catalogs.map(c => `<a class="file rv" href="${url("assets/catalogs/" + c.file)}">
    <span class="file__pic"><img src="${url("assets/img/" + c.img + "-sm.webp")}" alt="" width="410" height="512" loading="lazy"></span>
    <span><h3>${c.name}</h3><span>PDF · ${c.pages}</span><span class="file__go">${icon("download")} تحميل</span></span>
  </a>`).join("")}
</div></div></section>
${ctaBand()}`
});

/* ── 404 ────────────────────────────────────────────────── */
const notFound = page({
  title: "الصفحة غير موجودة",
  desc: "الصفحة التي تبحث عنها غير موجودة في دار المجلس.",
  canonical: "404.html",
  body: `<section class="nf"><div class="wrap"><h1>٤٠٤</h1><p>الصفحة اللي تدور عليها مش موجودة. خلّنا نرجّعك للرئيسية.</p>
    <a class="btn btn--solid" href="${url()}">الرئيسية ${icon("arrowStart")}</a></div></section>`
});

/* ── الكتابة ────────────────────────────────────────────── */
rmrf(OUT);
fs.mkdirSync(OUT, { recursive: true });

write("index.html", home);
write("about/index.html", about);
write("contact/index.html", contact);
write("catalogs/index.html", catalogsPage);
write("404.html", notFound);
categories.forEach(c => write(`category/${c.slug}/index.html`, categoryPage(c)));
products.forEach(p => write(`products/${p.slug}/index.html`, productPage(p)));

// أصول
const A = path.join(ROOT, "assets");
fs.cpSync(A, path.join(OUT, "assets"), { recursive: true });

// أيقونة
write("assets/img/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1e3a32"/><path d="M16 46V30a16 16 0 0 1 32 0v16h-6V30a10 10 0 0 0-20 0v16h-6Z" fill="#f0e2c9"/></svg>`);

// robots و sitemap
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${abs("sitemap.xml")}\n`);
const urls = ["", "about/", "contact/", "catalogs/",
  ...categories.map(c => `category/${c.slug}/`),
  ...products.map(p => `products/${p.slug}/`)];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${abs(u)}</loc></url>`).join("\n")}
</urlset>`);

// ملفات مساعدة
write("README.md", `# ${brand.name} — نموذج موقع

موقع ثابت (HTML/CSS/JS بدون أي مكتبات) لورشة تفصيل مجالس وكنب وستائر.
مبني كعيّنة على نفس مستوى موقع دانة الجزيرة للأثاث، بهوية ومحتوى مختلفين بالكامل.

## الصفحات
- \`/\` الرئيسية: هيرو ٤ شرائح، تصنيفات، رف منتجات بتبويبات، مخطط مقاسات تفاعلي، خامات، مراحل، أسئلة، كتالوجات.
- \`/category/<slug>/\` ستة أقسام مع تصفية بالطراز.
- \`/products/<slug>/\` ٢٤ صفحة منتج: معرض، جدول مواصفات، اختيارات، أسئلة، منتجات قريبة.
- \`/about/\` و \`/contact/\` (نموذج عرض سعر يبني رسالة واتساب) و \`/catalogs/\`.

## الميزات التفاعلية
بحث عربي (تطبيع الهمزات والتاء المربوطة والأرقام العربية)، مفضلة محفوظة في المتصفح، مخطط مقاسات يرسم SVG ويبني رسالة واتساب، نموذج عرض سعر، رف بتبويبات، هيرو شرائح، حركة ظهور.

## التشغيل
\`\`\`
node src/build.mjs   # يبني out/
python3 -m http.server -d out 8080
\`\`\`

## الصور
من Pexels برخصة الاستخدام المجاني (لا تشترط الإسناد). الأسماء والأرقام في الموقع تجريبية.
`);
write("CREDITS.md", `# مصادر الصور

كل الصور من Pexels (https://www.pexels.com) برخصة Pexels: الاستخدام المجاني التجاري بدون إسناد إلزامي.
تم قصّها وتصديرها بصيغة WebP.

الصور في هذا النموذج بديلة (placeholder) وليست أعمالاً حقيقية للعلامة.
`);

console.log(`✓ built ${urls.length} pages into ${OUT}`);
