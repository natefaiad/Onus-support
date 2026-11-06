(function () {
  "use strict";

  /* ---- Theme toggle ------------------------------------------------ */
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");

  function currentTheme() {
    var stored = null;
    try {
      stored = localStorage.getItem("onus-theme");
    } catch (e) {}
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("onus-theme", next);
      } catch (e) {}
    });
  }

  /* ---- iOS screenshot Light/Dark tabs ------------------------------- */
  var iosSlugs = [
    "01_splash",
    "02_onboarding_program_selection",
    "03_onboarding_permission_primer",
    "04_home",
    "05_history_empty",
    "06_progress_empty",
    "07_programs",
    "08_program_editor",
    "09_workouts",
    "10_workout_editor",
    "11_workout_editor_add_exercises",
    "12_workout_editor_configure",
    "13_settings_top",
    "14_settings_bottom",
    "15_active_session_(standard)",
    "15_active_session_(circuit)",
    "16_active_session_(standard)_rest_timer",
    "16_active_session_(circuit)_active_set",
    "16_active_session_(circuit)_rest_timer",
    "17_active_session_(standard)_personal_record",
    "18_active_session_(standard)_completed",
    "18_active_session_(circuit)_completed",
    "19_active_session_finish_workout",
    "20_history_stats",
    "21_history_sessions",
    "22_session_summary",
    "23_session_summary_template_changes",
    "24_progress_full",
    "25_paywall",
  ];

  var watchShots = [
    { file: "01_home_no_active_programs", label: "Home (No Active Programs)" },
    { file: "02_home", label: "Home" },
    { file: "03_workout_detail", label: "Workout Detail" },
    { file: "03_workout_detail_(circuit)", label: "Workout Detail" },
    { file: "04_active_session_(standard)_active_set", label: "Active Session" },
    { file: "04_active_session_(circuit)_active_set", label: "Active Session" },
    {
      file: "05_active_session_(standard)_summary",
      label: "Active Session Summary",
    },
    {
      file: "05_active_session_(circuit)_summary",
      label: "Active Session Summary",
    },
    {
      file: "06_active_session_(standard)_rest_timer",
      label: "Active Session Rest Timer",
    },
    {
      file: "06_active_session_(circuit)_rest_timer",
      label: "Active Session Rest Timer",
    },
    {
      file: "07_active_session_(standard)_personal_record",
      label: "Active Session Personal Record",
    },
    {
      file: "07_active_session_(circuit)_to_log",
      label: "Active Session To Log",
    },
    {
      file: "08_active_session_now_playing",
      label: "Active Session Now Playing",
    },
    {
      file: "09_active_session_completed",
      label: "Active Session Completed",
    },
    { file: "10_session_summary", label: "Session Summary" },
    { file: "11_template_changes", label: "Template Changes" },
  ];

  // Filenames mark workout-type-specific shots with "(circuit)" or "(standard)".
  var workoutTagPattern = /_?\((circuit|standard)\)/;

  function workoutTag(file) {
    var match = file.match(workoutTagPattern);
    return match ? match[1] : null;
  }

  function prettify(slug) {
    return slug
      .replace(workoutTagPattern, "")
      .replace(/^\d+[_-]/, "")
      .replace(/[_-]/g, " ")
      .replace(/\b\w/g, function (c) {
        return c.toUpperCase();
      });
  }

  function buildShotCard(opts) {
    var tag = workoutTag(opts.file);
    var tagLabel = tag ? tag.charAt(0).toUpperCase() + tag.slice(1) : "";
    var fullLabel = tag ? opts.label + " (" + tagLabel + ")" : opts.label;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = opts.className;
    btn.innerHTML =
      '<span class="frame"><img src="' +
      opts.src +
      '" alt="' +
      opts.altPrefix +
      fullLabel +
      opts.altSuffix +
      '" loading="lazy" width="' +
      opts.width +
      '" height="' +
      opts.height +
      '"></span>' +
      '<span class="cap">' +
      opts.label +
      (tag
        ? '<span class="shot-tag shot-tag-' + tag + '">' + tagLabel + "</span>"
        : "") +
      "</span>";
    btn.addEventListener("click", function () {
      openLightbox(opts.src, fullLabel);
    });
    return btn;
  }

  var iosGallery = document.querySelector("[data-ios-gallery]");
  var iosVariant = "Dark";

  function renderIosGallery() {
    if (!iosGallery) return;
    iosGallery.innerHTML = "";
    iosSlugs.forEach(function (slug) {
      iosGallery.appendChild(
        buildShotCard({
          file: slug,
          src: "Screenshots/iOS/" + iosVariant + "/" + slug + ".png",
          label: prettify(slug),
          className: "shot-card",
          altPrefix: "Onus iPhone screenshot — ",
          altSuffix: " (" + iosVariant + " mode)",
          width: 280,
          height: 609,
        }),
      );
    });
  }

  var iosTabs = document.querySelectorAll("[data-ios-tab]");
  iosTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      iosVariant = tab.getAttribute("data-ios-tab");
      iosTabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
      });
      renderIosGallery();
    });
  });

  renderIosGallery();

  var watchGallery = document.querySelector("[data-watch-gallery]");
  if (watchGallery) {
    watchShots.forEach(function (shot) {
      watchGallery.appendChild(
        buildShotCard({
          file: shot.file,
          src: "Screenshots/WatchOS/" + shot.file + ".png",
          label: shot.label,
          className: "shot-card watch",
          altPrefix: "Onus Apple Watch screenshot — ",
          altSuffix: "",
          width: 211,
          height: 257,
        }),
      );
    });
  }

  /* ---- Lightbox -------------------------------------------------------- */
  var lightbox = document.querySelector("[data-lightbox]");
  var lightboxImg = lightbox ? lightbox.querySelector("img") : null;

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.hasAttribute("data-lightbox-close"))
        closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }
})();
