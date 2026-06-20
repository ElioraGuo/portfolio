/* app.js — 渲染 + 中英切换 + 筛选 + PDF 弹层
   方案：切换显示（同一时刻只显一种语言），默认中文 zh。
   数据唯一来源：profile.js (PROFILE) / works.js (WORKS, CATS)。 */
(function () {
  "use strict";

  /* ---------- 状态 ---------- */
  var lang = "zh";          // 'zh' | 'en'
  var activeCat = "all";

  /* ---------- 小工具 ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pick(o, base) { return o[base + "_" + lang]; }      // e.g. pick(work,"title")
  function L(zh, en) { return lang === "zh" ? zh : en; }

  /* ---------- 静态文本（data-zh / data-en） ---------- */
  function applyStaticText() {
    document.querySelectorAll("[data-zh]").forEach(function (n) {
      var t = lang === "zh" ? n.getAttribute("data-zh") : n.getAttribute("data-en");
      if (t != null) n.textContent = t;
    });
    document.documentElement.lang = lang === "zh" ? "zh" : "en";
  }

  /* ---------- 左栏 ---------- */
  function renderSidebar() {
    var sb = document.getElementById("sidebar");
    sb.innerHTML = "";

    // 头像（缺图占位）
    var av = el("img", "avatar");
    av.src = "works/avatar.jpg";
    av.alt = PROFILE.name_zh + " / " + PROFILE.name_en;
    av.loading = "lazy";
    av.onerror = function () {
      var ph = el("div", "avatar ph", "avatar.jpg");
      av.replaceWith(ph);
    };
    sb.appendChild(av);

    // 标题行
    var title = el("div", "sb-title");
    title.appendChild(document.createTextNode("🎨 " + pick(PROFILE, "title")));
    var ten = el("span", "en", lang === "zh" ? PROFILE.title_en : PROFILE.title_zh);
    title.appendChild(ten);
    sb.appendChild(title);

    // 电话 + 邮箱
    var ph = el("div", "sb-email");
    ph.appendChild(document.createTextNode("📞 "));
    var pa = el("a", null, PROFILE.phone);
    pa.href = "tel:" + PROFILE.phone.replace(/\s/g, "");
    ph.appendChild(pa);
    sb.appendChild(ph);
    (PROFILE.emails || []).forEach(function(addr) {
      var em = el("div", "sb-email");
      em.appendChild(document.createTextNode("📮 "));
      var ea = el("a", null, addr);
      ea.href = "mailto:" + addr;
      em.appendChild(ea);
      sb.appendChild(em);
    });

    // 社交图标行（圆角方块，文字缩写）
    var soc = el("div", "socials");
    var abbr = { "作品集 / Portfolio": "↗", "GitHub": "GH", "Behance / 小红书": "Be", "Email": "@" };
    PROFILE.socials.forEach(function (s) {
      var a = el("a", "social-ico", abbr[s.label] || s.label.slice(0, 2));
      a.href = s.href;
      a.title = s.label;
      a.setAttribute("aria-label", s.label);
      if (!/^mailto:/.test(s.href)) { a.target = "_blank"; a.rel = "noopener"; }
      soc.appendChild(a);
    });
    sb.appendChild(soc);

    // 近况 / Updates
    var us = el("section", "sb-section");
    us.appendChild(el("h2", null, L("近况 / Updates", "Updates / 近况")));
    var ul = el("ul", "updates");
    PROFILE.updates.forEach(function (u) {
      var li = el("li");
      li.appendChild(el("span", "date", u.date));
      li.appendChild(el("span", null, lang === "zh" ? u.zh : u.en));
      ul.appendChild(li);
    });
    us.appendChild(ul);
    sb.appendChild(us);

    // 能力 / Skills
    var ss = el("section", "sb-section");
    ss.appendChild(el("h2", null, L("能力 / Skills", "Skills / 能力")));
    PROFILE.skills.forEach(function (g) {
      var grp = el("div", "skill-group");
      grp.appendChild(el("h3", null, pick(g, "head")));
      var gul = el("ul");
      g.items.forEach(function (it) { gul.appendChild(el("li", null, it)); });
      grp.appendChild(gul);
      ss.appendChild(grp);
    });
    sb.appendChild(ss);

    // 经历 / Experience
    var es = el("section", "sb-section");
    es.appendChild(el("h2", null, L("经历 / Experience", "Experience / 经历")));
    PROFILE.experience.forEach(function (x) {
      var item = el("div", "exp-item");
      item.appendChild(el("span", "exp-when", pick(x, "when")));
      item.appendChild(el("p", "exp-title", pick(x, "title")));
      item.appendChild(el("p", "exp-desc", pick(x, "desc")));
      es.appendChild(item);
    });
    sb.appendChild(es);
  }

  /* ---------- 右栏简介 ---------- */
  function renderIntro() {
    var box = document.getElementById("intro");
    box.innerHTML = "";

    var name = el("h1", "name");
    name.appendChild(document.createTextNode(PROFILE.name_zh));
    name.appendChild(el("span", "sep", "|"));
    name.appendChild(el("span", "en", PROFILE.name_en));
    box.appendChild(name);

    var bio = el("div", "bio");
    bio.appendChild(el("p", null, pick(PROFILE, "bio")));
    box.appendChild(bio);

    var co = el("div", "callout");
    co.appendChild(document.createTextNode(pick(PROFILE, "callout")));
    box.appendChild(co);
  }

  /* ---------- 筛选药丸 ---------- */
  function renderFilters() {
    var nav = document.getElementById("filters");
    nav.innerHTML = "";
    CATS.forEach(function (c) {
      var b = el("button", "pill filter-pill" + (c.id === activeCat ? " active" : ""), c[lang]);
      b.type = "button";
      b.setAttribute("aria-pressed", c.id === activeCat ? "true" : "false");
      b.addEventListener("click", function () {
        activeCat = c.id;
        renderFilters();
        renderWorks();
      });
      nav.appendChild(b);
    });
  }

  /* ---------- 作品列表 ---------- */
  function renderWorks() {
    var list = document.getElementById("works");
    list.innerHTML = "";
    var items = WORKS.filter(function (w) { return activeCat === "all" || w.cat === activeCat; });

    items.forEach(function (w) {
      var li = el("li", "work");

      // 缩略图（点击 = 打开首个 pdf，否则首个 link）
      var primary = firstPdf(w) || firstLink(w);
      var thumb = el("img", "work-thumb");
      thumb.src = "works/thumbs/" + w.thumb;
      thumb.alt = pick(w, "title");
      thumb.loading = "lazy";
      thumb.onerror = function () {
        var ph = el("div", "work-thumb ph", w.thumb);
        bindOpen(ph, w, primary);
        thumb.replaceWith(ph);
      };
      bindOpen(thumb, w, primary);
      li.appendChild(thumb);

      // 正文
      var body = el("div", "work-body");

      var h3 = el("h3", "work-title");
      h3.appendChild(document.createTextNode(w.title_zh));
      h3.appendChild(el("span", "slash", "/"));
      h3.appendChild(el("span", "en", w.title_en));
      body.appendChild(h3);

      body.appendChild(el("p", "work-role", pick(w, "role")));
      body.appendChild(el("p", "work-desc", pick(w, "desc")));

      // 类别药丸 + 标签药丸
      var meta = el("div", "work-meta");
      var catObj = CATS.filter(function (c) { return c.id === w.cat; })[0];
      meta.appendChild(el("span", "cat-pill", catObj ? catObj[lang] : w.cat));
      (lang === "zh" ? w.tags_zh : w.tags_en).forEach(function (t) {
        meta.appendChild(el("span", "tag-pill", t));
      });
      body.appendChild(meta);

      // 资源链接行
      var res = el("div", "work-res");
      w.resources.forEach(function (r, i) {
        if (i > 0) res.appendChild(el("span", "res-sep", "·"));
        var link = el("span", "res-link", lang === "zh" ? r.label_zh : r.label_en);
        link.setAttribute("role", "button");
        link.setAttribute("tabindex", "0");
        var act = function () {
          if (r.type === "pdf") openLightbox(pick(w, "title"), r.href);
          else window.open(r.href, "_blank", "noopener");
        };
        link.addEventListener("click", act);
        link.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); }
        });
        res.appendChild(link);
      });
      body.appendChild(res);

      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function firstPdf(w) {
    var r = w.resources.filter(function (x) { return x.type === "pdf"; })[0];
    return r ? { type: "pdf", href: r.href } : null;
  }
  function firstLink(w) {
    var r = w.resources.filter(function (x) { return x.type !== "pdf"; })[0];
    return r ? { type: "link", href: r.href } : null;
  }
  function bindOpen(node, w, primary) {
    if (!primary) { node.style.cursor = "default"; return; }
    node.setAttribute("role", "button");
    node.setAttribute("tabindex", "0");
    var act = function () {
      if (primary.type === "pdf") openLightbox(pick(w, "title"), primary.href);
      else window.open(primary.href, "_blank", "noopener");
    };
    node.addEventListener("click", act);
    node.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); }
    });
  }

  /* ---------- PDF 弹层 ---------- */
  var lb = document.getElementById("lightbox");
  var lbFrame = document.getElementById("lightbox-frame");
  var lbTitle = document.getElementById("lightbox-title");
  var lbOpen = document.getElementById("lb-open");
  var lbDownload = document.getElementById("lb-download");
  var lastFocus = null;

  function openLightbox(title, href) {
    lastFocus = document.activeElement;
    lbTitle.textContent = title;
    lbFrame.src = href;
    lbOpen.href = href;
    lbDownload.href = href;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    lbFrame.src = "about:blank";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  lb.querySelectorAll("[data-close]").forEach(function (n) {
    n.addEventListener("click", closeLightbox);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLightbox();
  });

  /* ---------- 语言切换 ---------- */
  function setLang(next) {
    var y = window.scrollY;
    lang = next;
    document.body.classList.toggle("lang-zh", lang === "zh");
    document.body.classList.toggle("lang-en", lang === "en");
    var tog = document.getElementById("lang-toggle");
    tog.classList.toggle("lang-zh", lang === "zh");
    tog.classList.toggle("lang-en", lang === "en");
    renderAll();
    window.scrollTo(0, y);   // 保持滚动位置
  }
  document.getElementById("lang-toggle").addEventListener("click", function () {
    setLang(lang === "zh" ? "en" : "zh");
  });

  /* ---------- 渲染汇总 ---------- */
  function renderAll() {
    applyStaticText();
    renderSidebar();
    renderIntro();
    renderFilters();
    renderWorks();
  }

  /* ---------- 启动 ---------- */
  document.body.classList.add("lang-zh");
  document.getElementById("lang-toggle").classList.add("lang-zh");
  renderAll();
})();
