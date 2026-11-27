const config = window.SITE_CONFIG;

function isRealValue(value, kind) {
  if (typeof value !== "string") return false;
  if (value.includes("REPLACE_ME")) return false;
  if (kind === "whatsapp") return /^\d{8,15}$/.test(value);
  if (kind === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (kind === "url") return /^https?:\/\//.test(value);
  return value.trim().length > 0;
}

function initHeader() {
  const header = document.querySelector(".hd");
  const menu = document.querySelector("#mm");
  const menuToggle = document.querySelector(".mb");

  window.addEventListener("scroll", () => header.classList.toggle("sc", window.scrollY > 8), {
    passive: true,
  });

  function setMenu(open) {
    const wasOpen = menu.classList.contains("o");
    menu.classList.toggle("o", open);
    menu.inert = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menu.querySelector("a[href]:not([hidden])")?.focus();
    } else if (wasOpen) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", () => {
    setMenu(!menu.classList.contains("o"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && menu.classList.contains("o")) {
      const focusableLinks = [...menu.querySelectorAll("a[href]:not([hidden])")];
      const firstLink = focusableLinks[0];
      const lastLink = focusableLinks[focusableLinks.length - 1];
      if (!menu.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastLink : firstLink)?.focus();
      } else if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault();
        lastLink?.focus();
      } else if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        firstLink?.focus();
      }
      return;
    }
    if (event.key === "Escape" && menu.classList.contains("o")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

function initProfilePhotos() {
  document.querySelectorAll("[data-profile-photo]").forEach((photo) => {
    photo.addEventListener("error", () => photo.classList.add("is-missing"));
  });
}

function initScrollReveal() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".rv, .wa");

  if (reducedMotion) {
    revealItems.forEach((item) => item.classList.add("in", "is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in", "is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
  );

  revealItems.forEach((item) => observer.observe(item));
}

function initHeroParallax() {
  const stage = document.querySelector("#stage");
  const hero = document.querySelector(".hero");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!stage || !hero || !finePointer || reducedMotion) return;

  let frame;
  hero.addEventListener("pointermove", (event) => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const bounds = stage.getBoundingClientRect();
      stage.style.setProperty("--px", ((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
      stage.style.setProperty("--py", ((event.clientY - bounds.top) / bounds.height - 0.5) * 14);
    });
  });
}

function initTimeline() {
  const timeline = document.querySelector("#tl");
  if (!timeline) return;

  const steps = [...timeline.querySelectorAll(".st")];

  function updateTimeline() {
    const bounds = timeline.getBoundingClientRect();
    const progress = Math.min(
      1,
      Math.max(0, (window.innerHeight * 0.62 - bounds.top) / bounds.height),
    );
    timeline.style.setProperty("--p", progress);
    steps.forEach((step) => {
      step.classList.toggle("on", step.getBoundingClientRect().top < window.innerHeight * 0.62);
    });
  }

  window.addEventListener("scroll", updateTimeline, { passive: true });
  window.addEventListener("resize", updateTimeline);
  updateTimeline();
}

function initFaq() {
  document.querySelectorAll("#faq button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".q");
      const open = !item.classList.contains("o");
      item.classList.toggle("o", open);
      button.setAttribute("aria-expanded", String(open));
    });
  });
}

function initPreviewDialog() {
  const dialog = document.querySelector("#dlg");
  const preview = document.querySelector("#mw");
  const fullLink = document.querySelector("#full-site");
  const urls = {
    school: "/school/",
    clinic: "/clinic/",
    homes: "/homes/",
  };
  let concept = "school";
  let device = "d";
  let trigger = null;

  function drawPreview() {
    preview.innerHTML = `
      <div class="preview-loading" role="status">Loading website…</div>
      <div class="preview-frame ${device === "p" ? "phone" : ""}">
        <iframe title="${concept} website preview" loading="lazy"></iframe>
      </div>`;
    const frame = preview.querySelector("iframe");
    const frameWrap = preview.querySelector(".preview-frame");
    const loading = preview.querySelector(".preview-loading");
    frame.addEventListener("load", () => loading.remove(), { once: true });
    frame.src = `${urls[concept]}?preview=1`;
    frameWrap.classList.toggle("phone", device === "p");
    fullLink.href = urls[concept];
    fullLink.setAttribute(
      "aria-label",
      `View full ${concept === "homes" ? "real estate" : concept} website`,
    );
    dialog
      .querySelectorAll("[data-c]")
      .forEach((button) =>
        button.setAttribute("aria-pressed", String(button.dataset.c === concept)),
      );
    dialog
      .querySelectorAll("[data-d]")
      .forEach((button) =>
        button.setAttribute("aria-pressed", String(button.dataset.d === device)),
      );
  }

  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      trigger = button;
      concept = button.dataset.open;
      drawPreview();
      dialog.showModal();
      document.body.style.overflow = "hidden";
    });
  });

  document.querySelectorAll(".wkS").forEach((visual) => {
    visual.addEventListener("click", (event) => {
      if (!event.target.closest("button")) visual.querySelector(".ex").click();
    });
  });

  dialog.addEventListener("click", (event) => {
    if (
      event.target === dialog ||
      event.target.closest(".x") ||
      event.target.closest("[data-close]")
    ) {
      dialog.close();
    } else if (event.target.dataset.c) {
      concept = event.target.dataset.c;
      drawPreview();
    } else if (event.target.dataset.d) {
      device = event.target.dataset.d;
      drawPreview();
    }
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    preview.innerHTML = "";
    if (trigger) trigger.focus();
  });
}

function initContactLinks() {
  const hasWhatsApp = isRealValue(config.whatsappNumber, "whatsapp");
  const hasEmail = isRealValue(config.contactEmail, "email");

  if (!hasWhatsApp) {
    console.warn("SITE_CONFIG: whatsappNumber is not configured.");
  } else {
    document.querySelectorAll("[data-wa]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const message = link.dataset.waMessage || config.whatsappMessage;
        window.open(
          `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`,
          "_blank",
          "noopener",
        );
      });
    });
  }

  document.querySelectorAll("[data-wa]").forEach((link) => {
    if (!hasWhatsApp) link.hidden = true;
  });

  if (!hasEmail) {
    console.warn("SITE_CONFIG: contactEmail is not configured.");
  }
  document.querySelectorAll("[data-mail]").forEach((link) => {
    if (!hasEmail) {
      link.hidden = true;
      return;
    }
    link.href = `mailto:${config.contactEmail}?subject=${encodeURIComponent(
      "Website enquiry",
    )}&body=${encodeURIComponent("Hello Tuoyo,\n\n")}`;
  });
}

function initSocialLinks() {
  const labels = { x: "X", threads: "Threads", tiktok: "TikTok", github: "GitHub" };
  const list = document.querySelector("[data-social-links]");
  if (!list) return;

  Object.entries(labels).forEach(([key, label]) => {
    const url = config.social[key];
    if (!isRealValue(url, "url")) return;
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    list.append(item);
  });
}

function initContactForm() {
  const form = document.querySelector("#f");
  if (!form) return;
  const status = document.querySelector("#fm");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const invalidField = [...form.querySelectorAll("[required]")].find(
      (field) => !field.checkValidity(),
    );

    if (invalidField) {
      status.textContent = "Please complete the required fields.";
      invalidField.focus();
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const formData = new FormData(form);
    formData.set("form-name", "enquiry");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });
      if (!response.ok) throw new Error("Submission failed");
      status.textContent = "Thanks — your enquiry was sent. I’ll reply as soon as I can.";
      form.reset();
    } catch (error) {
      const fallback = isRealValue(config.whatsappNumber, "whatsapp")
        ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
            "Hello Tuoyo, I tried to send a website enquiry.",
          )}`
        : null;
      status.textContent = "The enquiry could not be sent.";
      if (fallback) {
        const link = document.createElement("a");
        link.href = fallback;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = " Send it on WhatsApp instead.";
        status.append(link);
      }
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send enquiry <svg class="i"><use href="#ar"></use></svg>';
    }
  });
}

function init() {
  if (!config) {
    console.warn("SITE_CONFIG could not be loaded.");
    return;
  }
  document.documentElement.classList.add("js");
  initHeader();
  initProfilePhotos();
  initScrollReveal();
  initHeroParallax();
  initTimeline();
  initFaq();
  initPreviewDialog();
  initContactLinks();
  initSocialLinks();
  initContactForm();
}

init();
