(function () {
  var titles = {
    es: "Arturo Mandujano — desarrollador full stack",
    en: "Arturo Mandujano — full-stack developer",
  };
  var descriptions = {
    es: "Arturo Mandujano, desarrollador full stack con más de 8 años en e-commerce: PHP, Symfony, Vue, Nuxt, React y Next.js. Guadalajara.",
    en: "Arturo Mandujano, full-stack developer with more than 8 years in e-commerce: PHP, Symfony, Vue, Nuxt, React and Next.js. Guadalajara.",
  };
  var alts = {
    es: "Retrato de Arturo Mandujano",
    en: "Portrait of Arturo Mandujano",
  };
  var shotAlts = {
    suitup: {
      es: "Captura del sitio de Suitup",
      en: "Screenshot of the Suitup site",
    },
    promoselect: {
      es: "Captura de la tienda PromoSelect",
      en: "Screenshot of the PromoSelect store",
    },
    inbike: {
      es: "Captura del sitio de InBike Studio",
      en: "Screenshot of the InBike Studio site",
    },
    admin: {
      es: "Captura del admin de PromoSelect con una lista de negocios inventados",
      en: "Screenshot of the PromoSelect admin with a list of made-up deals",
    },
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function apply(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    document.title = titles[lang];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", descriptions[lang]);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", titles[lang]);
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", descriptions[lang]);
    var twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute("content", titles[lang]);
    var twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute("content", descriptions[lang]);
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_US" : "es_MX");
    var ogImageAlt = document.querySelector('meta[property="og:image:alt"]');
    if (ogImageAlt) ogImageAlt.setAttribute("content", shotAlts.promoselect[lang]);
    var twitterImageAlt = document.querySelector('meta[name="twitter:image:alt"]');
    if (twitterImageAlt) twitterImageAlt.setAttribute("content", shotAlts.promoselect[lang]);
    var portrait = document.getElementById("portrait");
    if (portrait) portrait.alt = alts[lang];
    document.querySelectorAll("[data-shot]").forEach(function (img) {
      var key = img.getAttribute("data-shot");
      if (shotAlts[key]) img.alt = shotAlts[key][lang];
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var active = button.getAttribute("data-set-lang") === lang;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    var group = document.querySelector(".lang");
    if (group) group.setAttribute("aria-label", lang === "en" ? "Language" : "Idioma");
    var nav = document.querySelector("nav");
    if (nav) nav.setAttribute("aria-label", lang === "en" ? "Sections" : "Secciones");
    try {
      localStorage.setItem("lang", lang);
    } catch (error) {}
    var url = new URL(location.href);
    if (url.searchParams.get("lang") !== lang) {
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("pointerdown", function () {
      button.dataset.pressed = "1";
    });
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-set-lang"));
    });
  });

  apply(document.documentElement.dataset.lang === "en" ? "en" : "es");

  function revealElement(el, options) {
    var delay = options.delay || 0;
    var distanceY = options.distanceY == null ? 12 : options.distanceY;
    var distanceX = options.distanceX || 0;
    var duration = options.duration || 420;
    var startAt = performance.now() + delay;
    function tick(now) {
      if (now < startAt) {
        requestAnimationFrame(tick);
        return;
      }
      var t = Math.min(1, (now - startAt) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.style.opacity = String(eased);
      el.style.transform =
        "translate(" + distanceX * (1 - eased) + "px," + distanceY * (1 - eased) + "px)";
      if (t < 1) requestAnimationFrame(tick);
      else {
        el.style.opacity = "";
        el.style.transform = "";
        el.classList.remove("reveal");
      }
    }
    requestAnimationFrame(tick);
  }

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    document.querySelectorAll(".chapter, .specs").forEach(function (el) {
      el.classList.add("reveal");
    });
    var seen = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          seen.unobserve(el);
          revealElement(el, { distanceY: 12 });
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      seen.observe(el);
    });

    var grid = document.querySelector(".logo-grid");
    if (grid) {
      var chips = Array.prototype.slice.call(grid.querySelectorAll(".logo-chip"));
      chips.forEach(function (chip) {
        chip.classList.add("reveal");
      });
      var gridSeen = new IntersectionObserver(
        function (entries) {
          if (!entries[0].isIntersecting) return;
          gridSeen.disconnect();
          chips.forEach(function (el, index) {
            var start = performance.now() + index * 42;
            function tick(now) {
              if (now < start) {
                requestAnimationFrame(tick);
                return;
              }
              var t = Math.min(1, (now - start) / 380);
              var eased = 1 - Math.pow(1 - t, 3);
              el.style.opacity = String(eased);
              el.style.transform = "translateY(" + (10 * (1 - eased)) + "px)";
              if (t < 1) requestAnimationFrame(tick);
              else {
                el.style.opacity = "";
                el.style.transform = "";
                el.classList.remove("reveal");
              }
            }
            requestAnimationFrame(tick);
          });
        },
        { threshold: 0.2 }
      );
      gridSeen.observe(grid);
    }
  }
})();
