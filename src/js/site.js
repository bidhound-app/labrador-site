(function () {
  var configEl = document.getElementById("site-config");
  var config = {};
  try {
    config = configEl ? JSON.parse(configEl.textContent) : {};
  } catch (error) {
    config = {};
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (min-width: 810px)");

  var menu = document.getElementById("site-menu");
  var menuToggle = document.querySelector(".menu-toggle");
  var menuLabel = menuToggle ? menuToggle.querySelector(".menu-label") : null;
  var dialog = document.getElementById("project-dialog");
  var fab = document.getElementById("get-started");
  var toTop = document.getElementById("to-top");
  var progress = document.getElementById("scroll-progress");
  var hero = document.querySelector(".js-hero");
  var cta = document.querySelector(".cta");
  var main = document.getElementById("content");
  var footer = document.querySelector(".footer");

  var menuOpen = false;
  var heroOut = false;
  var ctaIn = false;
  var lastTrigger = null;

  if (!document.documentElement.classList.contains("intro-skip")) {
    try {
      sessionStorage.setItem("labrador-intro", "1");
    } catch (error) {
      /* private mode */
    }
  }

  function scrollLocked() {
    var modalOpen = dialog && dialog.open;
    document.documentElement.classList.toggle("scroll-lock", menuOpen || modalOpen);
  }

  function syncFab() {
    if (!fab) return;
    var modalOpen = dialog && dialog.open;
    var show = heroOut && !ctaIn && !modalOpen && !menuOpen;
    fab.classList.toggle("is-visible", show);
    fab.inert = !show;
    fab.setAttribute("aria-hidden", show ? "false" : "true");
  }

  /* Scroll progress, back to top, one hero parallax. */
  var parallaxRoot = document.querySelector("[data-parallax]");
  var ticking = false;

  function onScrollFrame() {
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.round((y / max) * 100) : 0;
    if (progress) progress.textContent = String(Math.min(100, Math.max(0, pct)));
    if (toTop) {
      var showTop = y > 300;
      toTop.classList.toggle("is-visible", showTop);
      toTop.inert = !showTop;
    }
    if (parallaxRoot && !reduce && window.innerWidth >= 810) {
      var limit = parallaxRoot.offsetHeight * 0.22;
      var shift = Math.min(y * 0.5, limit);
      parallaxRoot.style.setProperty("--py", String(shift));
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  if (hero) {
    new IntersectionObserver(
      function (entries) {
        heroOut = !entries[0].isIntersecting;
        syncFab();
      },
      { threshold: 0 }
    ).observe(hero);
  } else {
    heroOut = true;
  }

  if (cta) {
    new IntersectionObserver(
      function (entries) {
        ctaIn = entries[0].isIntersecting && entries[0].intersectionRatio > 0.28;
        syncFab();
      },
      { threshold: [0, 0.28, 0.5] }
    ).observe(cta);
  }
  syncFab();

  /* Menu */
  var focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function focusableIn(root) {
    return Array.prototype.filter.call(root.querySelectorAll(focusableSelector), function (el) {
      return !el.closest("[inert]") && el.getClientRects().length > 0;
    });
  }

  function openMenu() {
    if (!menu || !menuToggle) return;
    menuOpen = true;
    menu.classList.add("is-open");
    menu.inert = false;
    menu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    if (menuLabel) menuLabel.textContent = "Close";
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    if (cta) cta.inert = true;
    scrollLocked();
    syncFab();
    var links = focusableIn(menu);
    if (links[0]) links[0].focus();
  }

  function closeMenu(restore) {
    if (!menu || !menuToggle || !menuOpen) return;
    menuOpen = false;
    menu.classList.remove("is-open");
    menu.inert = true;
    menu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    if (menuLabel) menuLabel.textContent = "Menu";
    if (main) main.inert = false;
    if (footer) footer.inert = false;
    if (cta) cta.inert = false;
    scrollLocked();
    syncFab();
    if (restore !== false) menuToggle.focus();
  }

  if (menuToggle && menu) {
    menu.inert = true;
    menuToggle.addEventListener("click", function () {
      if (menuOpen) closeMenu(true);
      else openMenu();
    });
    menu.addEventListener("click", function (event) {
      if (event.target === menu) closeMenu(true);
    });
  }

  function trapMenu(event) {
    if (!menuOpen || event.key !== "Tab") return;
    var items = focusableIn(menu);
    if (menuToggle) items.push(menuToggle);
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* Project modal */
  var projectForm = document.getElementById("project-form");
  var projectTitle = document.getElementById("project-title");

  function openModal(trigger) {
    if (!dialog) return;
    lastTrigger = trigger || document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    dialog.classList.remove("is-shown");
    var card = dialog.querySelector(".modal-card");
    if (card && trigger && trigger.getBoundingClientRect && !reduce) {
      var cardRect = card.getBoundingClientRect();
      var triggerRect = trigger.getBoundingClientRect();
      var ox = triggerRect.left + triggerRect.width / 2 - cardRect.left;
      var oy = triggerRect.top + triggerRect.height / 2 - cardRect.top;
      card.style.transformOrigin = ox + "px " + oy + "px";
    }
    requestAnimationFrame(function () {
      dialog.classList.add("is-shown");
    });
    scrollLocked();
    syncFab();
    if (projectTitle) projectTitle.focus();
  }

  function closeModal() {
    if (!dialog || !dialog.open) return;
    dialog.classList.remove("is-shown");
    dialog.close();
    scrollLocked();
    syncFab();
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeModal();
    });
    dialog.addEventListener("close", function () {
      dialog.classList.remove("is-shown");
      scrollLocked();
      syncFab();
    });
    dialog.querySelectorAll("[data-close-modal]").forEach(function (button) {
      button.addEventListener("click", closeModal);
    });
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-open-project]");
    if (!trigger) return;
    event.preventDefault();
    if (menuOpen) closeMenu(false);
    openModal(trigger);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (dialog && dialog.open) {
        event.preventDefault();
        closeModal();
        return;
      }
      if (menuOpen) {
        event.preventDefault();
        closeMenu(true);
      }
      return;
    }
    trapMenu(event);
  });

  /* Services: highlight the hovered card. Phone shows every title at full contrast in CSS. */
  var serviceGrid = document.querySelector(".services-grid");
  var serviceTag = document.getElementById("service-tag");
  if (serviceGrid) {
    var cards = Array.prototype.slice.call(serviceGrid.querySelectorAll(".svc"));
    var defaultCard = serviceGrid.querySelector(".svc.is-active") || cards[1] || cards[0];

    function setActive(card) {
      cards.forEach(function (item) {
        item.classList.toggle("is-active", item === card);
      });
      if (!serviceTag || !card) return;
      var tag = card.getAttribute("data-tag") || "";
      serviceTag.textContent = tag;
      serviceTag.classList.toggle("is-empty", tag === "");
    }

    function bindHover() {
      if (!fineHover.matches) return;
      cards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
          setActive(card);
        });
      });
      serviceGrid.addEventListener("mouseleave", function () {
        setActive(defaultCard);
      });
    }
    bindHover();
    fineHover.addEventListener("change", bindHover);

    serviceGrid.addEventListener("click", function (event) {
      var card = event.target.closest(".svc");
      if (!card || window.innerWidth < 810) return;
      defaultCard = card;
      setActive(card);
    });
  }

  /* FAQ */
  document.querySelectorAll(".faq-trigger").forEach(function (button) {
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;
      var open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", open ? "true" : "false");
      panel.classList.toggle("is-open", open);
      panel.inert = !open;
    });
  });

  /* Word cycler. Reduced motion keeps the first word. */
  var wordEl = document.querySelector(".cycler-word");
  var pauseBtn = document.querySelector(".cycler-pause");
  if (wordEl && !reduce) {
    var words = ["Design", "Plan", "Build", "Develop", "Consult"];
    var index = 0;
    var paused = false;
    var timer = 0;

    function show(next) {
      wordEl.classList.add("is-out");
      window.setTimeout(function () {
        wordEl.textContent = words[next];
        wordEl.classList.remove("is-out");
        index = next;
      }, 280);
    }

    function tick() {
      if (paused) return;
      show((index + 1) % words.length);
    }

    timer = window.setInterval(tick, 3300);

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        paused = !paused;
        pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
        var label = pauseBtn.querySelector(".sr-only");
        if (label) label.textContent = paused ? "Play changing words" : "Pause changing words";
        if (!paused) show((index + 1) % words.length);
      });
    }

    var kicker = document.querySelector(".hero-kicker");
    if (kicker) {
      kicker.addEventListener("mouseenter", function () {
        paused = true;
      });
      kicker.addEventListener("mouseleave", function () {
        if (pauseBtn && pauseBtn.getAttribute("aria-pressed") === "true") return;
        paused = false;
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        window.clearInterval(timer);
        timer = 0;
      } else if (!timer) {
        timer = window.setInterval(tick, 3300);
      }
    });
  }

  /* Forms */
  function fieldError(input, message) {
    var error = document.getElementById(input.getAttribute("aria-describedby"));
    var invalid = !input.checkValidity();
    if (input.type === "email" && input.value && invalid) invalid = true;
    if (!input.value && input.required) invalid = true;
    if (input.tagName === "SELECT" && input.required && !input.value) invalid = true;
    if (!invalid && input.type === "email") invalid = !input.validity.valid;
    input.setAttribute("aria-invalid", invalid ? "true" : "false");
    if (error) {
      error.hidden = !invalid;
      if (invalid && message) error.textContent = message;
    }
    return !invalid;
  }

  function wireForm(form, options) {
    if (!form) return;
    var status = form.querySelector(".form-status");
    var submitBtn = form.querySelector("[type='submit']");

    function refreshValidityClass() {
      form.classList.toggle("is-valid", form.checkValidity());
    }

    form.addEventListener("input", refreshValidityClass);
    form.addEventListener("change", refreshValidityClass);

    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      if (input.classList.contains("hp-input")) return;
      input.addEventListener("blur", function () {
        if (input.tagName === "SELECT") fieldError(input, "Select a service.");
        else if (input.type === "email") fieldError(input, "Enter a valid email address.");
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;
      form.querySelectorAll("input, select, textarea").forEach(function (input) {
        if (input.classList.contains("hp-input")) return;
        var message = input.tagName === "SELECT" ? "Select a service." : "Enter a valid email address.";
        var ok = input.required || input.value ? fieldError(input, message) : true;
        if (!ok && !firstInvalid) firstInvalid = input;
      });
      refreshValidityClass();
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var honeypot = form.querySelector(".hp-input");
      if (honeypot && honeypot.value) {
        showStatus(options.success, false);
        return;
      }

      if (config.formPending || !config.formEndpoint || String(config.formEndpoint).indexOf("placeholder") !== -1) {
        showStatus("This form isn’t connected yet. Email " + (config.email || "hello@labradorinc.com") + " and we’ll reply.", true);
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.label = submitBtn.textContent;
        submitBtn.textContent = "Sending…";
      }
      form.setAttribute("aria-busy", "true");

      fetch(config.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          showStatus(options.success, false);
          form.reset();
          refreshValidityClass();
        })
        .catch(function () {
          showStatus(options.error, true);
        })
        .finally(function () {
          form.removeAttribute("aria-busy");
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = submitBtn.dataset.label || "Send";
          }
        });
    });

    function showStatus(message, isError) {
      if (!status) return;
      status.hidden = false;
      status.textContent = message;
      status.classList.toggle("is-error", !!isError);
      if (!isError && options.replace) {
        form.querySelectorAll(".field, .btn-send, .privacy, .pending-note, .btn-book, .or, .form-intro").forEach(function (el) {
          el.hidden = true;
        });
      }
      status.setAttribute("tabindex", "-1");
      status.focus();
    }
  }

  wireForm(projectForm, {
    success: "Thanks, we'll be in touch.",
    error: "Something went wrong. Please try again.",
    replace: true,
  });

  wireForm(document.getElementById("newsletter-form"), {
    success: "Subscribed",
    error: "Something went wrong",
    replace: false,
  });
})();
