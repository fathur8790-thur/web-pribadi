/* Progressive enhancement for the portfolio.
   Everything here is optional: without JS the page is fully readable. */
(function () {
    "use strict";

    var root = document.documentElement;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ----- Footer year ----- */
    var yearEl = document.querySelector("[data-year]");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    /* ----- Mobile menu ----- */
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav-menu");

    if (toggle && nav) {
        var setMenu = function (open) {
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
            nav.classList.toggle("is-open", open);
            document.body.classList.toggle("menu-open", open);
        };

        toggle.addEventListener("click", function () {
            setMenu(toggle.getAttribute("aria-expanded") !== "true");
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                setMenu(false);
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
                setMenu(false);
                toggle.focus();
            }
        });

        var desktop = window.matchMedia("(min-width: 861px)");
        var onChange = function (event) {
            if (event.matches) setMenu(false);
        };
        if (desktop.addEventListener) {
            desktop.addEventListener("change", onChange);
        } else if (desktop.addListener) {
            desktop.addListener(onChange);
        }
    }

    /* ----- Staggered reveal on first view ----- */
    var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

    if (!reveals.length) {
        return;
    }

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
        reveals.forEach(function (el) {
            el.classList.add("is-in");
        });
        return;
    }

    /* 80ms between siblings in the same list, capped so long lists stay quick. */
    var counters = new Map();
    reveals.forEach(function (el) {
        var parent = el.parentElement;
        var index = counters.get(parent) || 0;
        el.style.setProperty("--delay", Math.min(index, 5) * 80 + "ms");
        counters.set(parent, index + 1);
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
        });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });

    reveals.forEach(function (el) {
        observer.observe(el);
    });

    /* ----- Active section in the nav ----- */
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var sections = links
        .map(function (link) {
            var id = link.getAttribute("href");
            return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
        })
        .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) {
        return;
    }

    var setCurrent = function (id) {
        links.forEach(function (link) {
            if (link.getAttribute("href") === "#" + id) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) setCurrent(entry.target.id);
        });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (section) {
        spy.observe(section);
    });

    if (reduceMotion.addEventListener) {
        reduceMotion.addEventListener("change", function (event) {
            if (!event.matches) return;
            reveals.forEach(function (el) {
                el.classList.add("is-in");
            });
        });
    }
})();
