/* دار المجلس — سكربت الموقع (بدون مكتبات) */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── تثبيت الترويسة ───────────────────────────────────── */
  var head = $(".head");
  if (head) {
    var onScroll = function () {
      head.classList.toggle("is-stuck", window.scrollY > 8);
      var top = $(".float__btn--top");
      if (top) top.classList.toggle("is-on", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ── قائمة الموبايل ───────────────────────────────────── */
  var mnav = $(".mnav");
  if (mnav) {
    var openNav = function (on) {
      mnav.classList.toggle("is-open", on);
      document.body.style.overflow = on ? "hidden" : "";
      var b = $(".burger");
      if (b) b.setAttribute("aria-expanded", on ? "true" : "false");
      if (on) { var first = mnav.querySelector("a"); if (first) first.focus(); }
    };
    $$("[data-nav-open]").forEach(function (b) { b.addEventListener("click", function () { openNav(true); }); });
    $$("[data-nav-close]").forEach(function (b) { b.addEventListener("click", function () { openNav(false); }); });
    mnav.addEventListener("click", function (e) { if (e.target.tagName === "A") openNav(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && mnav.classList.contains("is-open")) openNav(false); });
  }

  /* ── الهيرو ───────────────────────────────────────────── */
  var hero = $("[data-hero]");
  if (hero) {
    var slides = $$(".hero__slide", hero);
    var dots = $$(".hero__dot", hero);
    var idx = 0, timer = null, DUR = 6500;

    var show = function (n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle("is-on", i === idx);
        s.setAttribute("aria-hidden", i === idx ? "false" : "true");
      });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-on", i === idx);
        d.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    };
    var play = function () {
      if (reduce) return;
      stop();
      timer = setInterval(function () { show(idx + 1); }, DUR);
    };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };

    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { show(i); play(); });
    });
    $$("[data-hero-dir]", hero).forEach(function (b) {
      b.addEventListener("click", function () {
        show(idx + parseInt(b.getAttribute("data-hero-dir"), 10)); play();
      });
    });
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", play);
    hero.addEventListener("focusin", stop);
    hero.addEventListener("focusout", play);
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(idx + 1); play(); }
      if (e.key === "ArrowRight") { show(idx - 1); play(); }
    });

    // سحب بالإصبع
    var sx = 0, sy = 0;
    hero.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { show(idx + (dx > 0 ? 1 : -1)); play(); }
    }, { passive: true });

    show(0);
    play();
  }

  /* ── رف المنتجات: تبويبات وأسهم ───────────────────────── */
  $$("[data-rail]").forEach(function (rail) {
    var tabs = $$("[data-tab]", rail);
    var panels = $$("[data-panel]", rail);
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.getAttribute("data-tab");
        tabs.forEach(function (t) { t.setAttribute("aria-pressed", t === tab ? "true" : "false"); t.classList.toggle("is-on", t === tab); });
        panels.forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== key; });
        var track = $("[data-panel]:not([hidden]) .rail__track", rail);
        if (track) track.scrollTo({ left: 0 });
      });
    });
    $$("[data-rail-dir]", rail).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var track = $("[data-panel]:not([hidden]) .rail__track", rail);
        if (!track) return;
        var dir = parseInt(btn.getAttribute("data-rail-dir"), 10);
        track.scrollBy({ left: dir * Math.max(280, track.clientWidth * 0.8), behavior: reduce ? "auto" : "smooth" });
      });
    });
  });

  /* ── المفضلة ──────────────────────────────────────────── */
  var FAV_KEY = "dm:favs";
  var readFavs = function () {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; }
  };
  var writeFavs = function (list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) {}
    paintFavs();
  };
  var favSheet = $("#sheet-favs");
  var paintFavs = function () {
    var list = readFavs();
    $$("[data-fav-count]").forEach(function (el) {
      el.textContent = list.length;
      el.classList.toggle("is-on", list.length > 0);
    });
    $$("[data-fav]").forEach(function (btn) {
      var on = list.indexOf(btn.getAttribute("data-fav")) > -1;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", (on ? "إزالة من المفضلة: " : "أضف إلى المفضلة: ") + (btn.getAttribute("data-fav-name") || ""));
    });
    if (favSheet) {
      var body = $("[data-fav-list]", favSheet);
      var data = window.DM_PRODUCTS || {};
      if (!list.length) {
        body.innerHTML = '<p class="sheet__hint">لا توجد قطع محفوظة بعد. اضغط رمز الحفظ على أي منتج لتعود إليه هنا.</p>';
      } else {
        body.innerHTML = list.map(function (slug) {
          var p = data[slug]; if (!p) return "";
          return '<a class="result" href="/products/' + slug + '/">' +
            '<img class="result__pic" src="/assets/img/' + p.img + '-sm.webp" alt="" width="56" height="56" loading="lazy">' +
            '<span class="result__body"><span class="result__name">' + p.name + '</span><span class="result__cat">' + p.cat + '</span></span>' +
            '<span class="result__go">افتح</span></a>';
        }).join("");
      }
    }
  };
  $$("[data-fav]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var slug = btn.getAttribute("data-fav");
      var list = readFavs();
      var i = list.indexOf(slug);
      if (i > -1) list.splice(i, 1); else list.push(slug);
      writeFavs(list);
    });
  });

  /* ── النوافذ ──────────────────────────────────────────── */
  var openSheet = function (sheet) {
    if (!sheet) return;
    sheet.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var f = sheet.querySelector("input, button");
    if (f) setTimeout(function () { f.focus(); }, 60);
  };
  var closeSheet = function (sheet) {
    if (!sheet) return;
    sheet.classList.remove("is-open");
    if (!mnav || !mnav.classList.contains("is-open")) document.body.style.overflow = "";
  };
  $$("[data-open]").forEach(function (b) {
    b.addEventListener("click", function () {
      var target = document.getElementById(b.getAttribute("data-open"));
      openSheet(target);
      if (target && target.id === "sheet-search") {
        var inp = $(".sheet__input", target);
        if (inp) { inp.value = ""; renderSearch(""); }
      }
    });
  });
  $$(".sheet").forEach(function (sheet) {
    sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(sheet); });
    $$("[data-close]", sheet).forEach(function (b) { b.addEventListener("click", function () { closeSheet(sheet); }); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    $$(".sheet.is-open").forEach(closeSheet);
  });

  /* ── البحث ────────────────────────────────────────────── */
  var SEARCH = window.DM_SEARCH || [];
  var searchSheet = $("#sheet-search");
  var norm = function (s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")   // تشكيل وتطويل
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
      .replace(/[^\w\u0600-\u06FF\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };
  var searchCat = "", searchStyle = "";

  var renderSearch = function (q) {
    if (!searchSheet) return;
    var body = $("[data-search-list]", searchSheet);
    var nq = norm(q);
    var rows = SEARCH.filter(function (it) {
      if (searchCat && it.cat !== searchCat) return false;
      if (searchStyle && it.style !== searchStyle) return false;
      if (!nq) return true;
      var hay = norm(it.name + " " + it.cat + " " + it.tag + " " + it.words);
      return nq.split(" ").every(function (w) { return hay.indexOf(w) > -1; });
    }).slice(0, 12);

    if (!q && !searchCat && !searchStyle) {
      body.innerHTML = '<p class="sheet__hint">اكتب اسم قطعة أو نوعها، مثل «مجلس» أو «ستائر» أو «حرف L».</p>';
      return;
    }
    if (!rows.length) {
      body.innerHTML = '<p class="sheet__hint">لا يوجد منتج مطابق. جرّب كلمة أقصر أو أزل الفلاتر.</p>';
      return;
    }
    body.innerHTML = rows.map(function (it) {
      return '<a class="result" href="/products/' + it.slug + '/">' +
        '<img class="result__pic" src="/assets/img/' + it.img + '-sm.webp" alt="" width="56" height="56" loading="lazy">' +
        '<span class="result__body"><span class="result__name">' + it.name + '</span>' +
        '<span class="result__cat">' + it.cat + " · " + it.style + '</span></span>' +
        '<span class="result__go">افتح</span></a>';
    }).join("");
  };

  if (searchSheet) {
    var input = $(".sheet__input", searchSheet);
    input.addEventListener("input", function () { renderSearch(input.value); });
    $$("[data-scat]", searchSheet).forEach(function (chip) {
      chip.addEventListener("click", function () {
        var v = chip.getAttribute("data-scat");
        searchCat = searchCat === v ? "" : v;
        $$("[data-scat]", searchSheet).forEach(function (c) { c.classList.toggle("is-on", c.getAttribute("data-scat") === searchCat); c.setAttribute("aria-pressed", c === chip && searchCat ? "true" : "false"); });
        renderSearch(input.value);
      });
    });
    $$("[data-sstyle]", searchSheet).forEach(function (chip) {
      chip.addEventListener("click", function () {
        var v = chip.getAttribute("data-sstyle");
        searchStyle = searchStyle === v ? "" : v;
        $$("[data-sstyle]", searchSheet).forEach(function (c) { c.classList.toggle("is-on", c.getAttribute("data-sstyle") === searchStyle); c.setAttribute("aria-pressed", c === chip && searchStyle ? "true" : "false"); });
        renderSearch(input.value);
      });
    });
    renderSearch("");
  }

  /* ── مخطط المقاسات ────────────────────────────────────── */
  $$("[data-planner]").forEach(function (root) {
    var wa = root.getAttribute("data-wa");
    var wallA = $("[data-plan-a]", root), wallB = $("[data-plan-b]", root);
    var typeSel = $("[data-plan-type]", root);
    var outA = $("[data-out-a]", root), outB = $("[data-out-b]", root);
    var svg = $("[data-plan-svg]", root);
    var sum = $("[data-plan-sum]", root);
    var send = $("[data-plan-send]", root);

    var AR = "٠١٢٣٤٥٦٧٨٩";
    var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); };

    var draw = function () {
      if (!svg) return;
      var a = +wallA.value, b = +wallB.value;
      var type = typeSel ? typeSel.value : "l";
      if (outA) outA.textContent = ar(a) + " سم";
      if (outB) outB.textContent = ar(b) + " سم";

      // مساحة الرسم: 320x240 مع هامش 24
      var W = 320, H = 240, pad = 26;
      var maxLen = Math.max(a, b);
      var scale = Math.min((W - pad * 2) / maxLen, (H - pad * 2) / maxLen);
      var aw = a * scale, bw = b * scale;
      var seatD = Math.min(58, Math.max(30, 90 * scale * 0.9)); // عمق الجلسة
      var x0 = pad, y0 = pad;
      var parts = [];

      // الجدران
      parts.push('<path class="wall" d="M' + x0 + ' ' + (y0 + H - pad * 2) + ' V' + y0 + ' H' + (x0 + aw) + '"/>');
      if (type === "l") {
        parts.push('<path class="wall" d="M' + (x0 + aw) + ' ' + y0 + ' V' + (y0 + bw) + '"/>');
      } else if (type === "split") {
        parts.push('<path class="wall" d="M' + (x0 + aw) + ' ' + y0 + ' V' + (y0 + bw) + '"/>');
      }

      // الجلسات على الجدار الأول
      var nA = Math.max(1, Math.round(a / 70));
      var segA = aw / nA;
      for (var i = 0; i < nA; i++) {
        parts.push('<rect class="piece" x="' + (x0 + i * segA + 2) + '" y="' + (y0 + 4) + '" width="' + (segA - 4) + '" height="' + seatD + '" rx="4"/>');
      }
      // الجلسات على الجدار الثاني
      if (type !== "line") {
        var nB = Math.max(1, Math.round(b / 70));
        var segB = bw / nB;
        for (var j = 0; j < nB; j++) {
          parts.push('<rect class="piece piece--soft" x="' + (x0 + aw - seatD - 4) + '" y="' + (y0 + j * segB + 2) + '" width="' + seatD + '" height="' + (segB - 4) + '" rx="4"/>');
        }
      }
      // قياسات
      parts.push('<line class="dim" x1="' + x0 + '" y1="' + (y0 + H - pad * 2 + 14) + '" x2="' + (x0 + aw) + '" y2="' + (y0 + H - pad * 2 + 14) + '"/>');
      parts.push('<text x="' + (x0 + aw / 2) + '" y="' + (y0 + H - pad * 2 + 30) + '" text-anchor="middle">' + ar(a) + " سم</text>");
      if (type !== "line") {
        parts.push('<line class="dim" x1="' + (x0 + aw + 14) + '" y1="' + y0 + '" x2="' + (x0 + aw + 14) + '" y2="' + (y0 + bw) + '"/>');
        parts.push('<text x="' + (x0 + aw + 22) + '" y="' + (y0 + bw / 2) + '" text-anchor="start">' + ar(b) + "</text>");
      }
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.innerHTML = parts.join("");

      var seats = nA + (type !== "line" ? Math.max(1, Math.round(b / 70)) : 0);
      if (sum) {
        sum.innerHTML = "المساحة: <b>" + ar(Math.round(a / 100 * 10) / 10) + " × " + ar(Math.round(b / 100 * 10) / 10) + " م</b>" +
          "<span>عدد الجلسات التقديري: <b>" + ar(seats) + "</b> — يتأكد بعد القياس على الطبيعة.</span>";
      }
      if (send) {
        var msg = "السلام عليكم، أبغى عرض سعر لمجلس:\n" +
          "النوع: " + (type === "l" ? "مجلس حرف L" : type === "line" ? "مجلس متصل بجدار واحد" : "مجلس قطع منفصلة") + "\n" +
          "طول الجدار الأول: " + a + " سم\n" +
          (type !== "line" ? "طول الجدار الثاني: " + b + " سم\n" : "") +
          "عدد الجلسات التقديري: " + seats;
        send.setAttribute("href", "https://wa.me/" + wa + "?text=" + encodeURIComponent(msg));
      }
    };
    [wallA, wallB, typeSel].forEach(function (el) {
      if (el) el.addEventListener("input", draw);
      if (el) el.addEventListener("change", draw);
    });
    // تعبئة شريط التمرير
    var fill = function (el) {
      if (!el) return;
      var pct = ((el.value - el.min) / (el.max - el.min)) * 100;
      el.style.setProperty("--fill", pct + "%");
    };
    [wallA, wallB].forEach(function (el) {
      if (!el) return;
      el.addEventListener("input", function () { fill(el); });
      fill(el);
    });
    draw();
  });

  /* ── نموذج عرض السعر ──────────────────────────────────── */
  $$("[data-quote]").forEach(function (form) {
    var wa = form.getAttribute("data-wa");
    var ok = $("[data-quote-ok]", form);
    var get = function (name) { return form.querySelector('[data-f="' + name + '"]'); };
    var setErr = function (field, msg) {
      var box = form.querySelector('[data-err="' + field + '"]');
      var input = get(field);
      if (box) box.textContent = msg || "";
      if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = get("name"), phone = get("phone"), prod = get("prod");
      var bad = false;
      setErr("name", ""); setErr("phone", ""); setErr("prod", "");
      if (!name.value.trim() || name.value.trim().length < 2) { setErr("name", "اكتب اسمك لو سمحت."); bad = true; }
      var digits = phone.value.replace(/[^\d]/g, "").replace(/^966/, "0");
      if (!/^05\d{8}$/.test(digits)) { setErr("phone", "رقم الجوال يبدأ بـ 05 ويكون ١٠ أرقام."); bad = true; }
      if (prod && !prod.value) { setErr("prod", "اختر نوع القطعة."); bad = true; }
      if (bad) { var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }

      var lines = [
        "السلام عليكم، أبغى عرض سعر:",
        "الاسم: " + name.value.trim(),
        "الجوال: " + digits,
        "النوع: " + (prod ? prod.options[prod.selectedIndex].text : ""),
        get("size").value.trim() ? "المقاس: " + get("size").value.trim() : "",
        get("pieces").value.trim() ? "التكوين: " + get("pieces").value.trim() : "",
        get("fabric").value.trim() ? "القماش: " + get("fabric").value.trim() : "",
        get("notes").value.trim() ? "ملاحظات: " + get("notes").value.trim() : ""
      ].filter(Boolean);
      var url = "https://wa.me/" + wa + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      if (ok) {
        ok.hidden = false;
        ok.textContent = "جهزنا رسالتك على واتساب. لو ما فتحش تلقائياً، اضغط الزر مرة تانية.";
      }
    });
  });

  /* ── معرض المنتج ──────────────────────────────────────── */
  $$("[data-gallery]").forEach(function (g) {
    var main = $(".gallery__main img", g);
    $$("[data-thumb]", g).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var full = btn.getAttribute("data-full");
        if (full && main) { main.src = full; main.removeAttribute("srcset"); }
        $$("[data-thumb]", g).forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      });
    });
  });

  /* ── فلاتر صفحة القسم ─────────────────────────────────── */
  $$("[data-facets]").forEach(function (bar) {
    var grid = $(bar.getAttribute("data-facets"));
    if (!grid) return;
    var cards = $$("[data-style]", grid);
    var count = $("[data-count]");
    bar.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-facet]");
      if (!chip) return;
      var v = chip.getAttribute("data-facet");
      var on = chip.getAttribute("aria-pressed") === "true";
      $$("[data-facet]", bar).forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", on ? "false" : "true");
      var filter = on ? "" : v;
      var shown = 0;
      cards.forEach(function (c) {
        var keep = !filter || c.getAttribute("data-style") === filter;
        c.hidden = !keep;
        if (keep) shown++;
      });
      if (count) count.textContent = shown;
      var empty = $("[data-empty]", grid.parentNode);
      if (empty) empty.hidden = shown !== 0;
    });
  });

  /* ── ظهور العناصر ─────────────────────────────────────── */
  var rv = $$(".rv");
  if (rv.length) {
    if (!("IntersectionObserver" in window) || reduce) {
      rv.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      rv.forEach(function (el) { io.observe(el); });
    }
  }

  /* ── زر أعلى الصفحة ───────────────────────────────────── */
  var toTop = $(".float__btn--top");
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  paintFavs();
})();
