(() => {
  "use strict";

  const config = window.AKATEX_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  let lastSubmitAt = 0;

  const escapeText = (value) => String(value || "").trim();

  function whatsappUrl(message) {
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function messageFor(topic) {
    const subject = topic ? `Me gustaría cotizar ${topic}.` : "Quiero cotizar un proyecto de revestimientos y texturas.";
    return [
      "Hola AKATEX,",
      subject,
      "Mi zona es:",
      "Tipo de espacio:",
      "Puedo enviar fotos y medidas aproximadas por aquí."
    ].join("\n");
  }

  function setText(selector, value, optional = false) {
    $$(selector).forEach((node) => {
      node.textContent = value || "";
      if (optional) node.hidden = !value;
    });
  }

  function safeExternalUrl(value) {
    if (!value) return "";
    try {
      const url = new URL(value, window.location.origin);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch (_) {
      return "";
    }
  }

  function setGlobalData() {
    setText(".js-year", new Date().getFullYear());
    setText(".js-phone", config.phone || "");
    setText(".js-email", config.email || "", true);
    setText(".js-hours", config.hours || "");
    setText(".js-province-notice", config.provinceNotice || "");

    $$(".js-whatsapp").forEach((link) => {
      const topic = link.dataset.whatsappTopic || "";
      link.href = whatsappUrl(messageFor(topic));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    $$('a[data-social]').forEach((link) => {
      const network = link.dataset.social;
      const href = safeExternalUrl(config.socials && config.socials[network]);
      if (!href) {
        link.hidden = true;
        return;
      }
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    $$("img[data-logo]").forEach((img) => {
      const fallback = () => {
        img.classList.add("is-missing");
        img.alt = "AKATEX";
      };
      img.addEventListener("error", fallback, { once: true });
      if (img.complete && img.naturalWidth === 0) fallback();
    });
  }

  function setupNav() {
    const toggle = $(".nav-toggle");
    const nav = $(".main-nav");
    if (!toggle || !nav) return;

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 840) close();
    });
  }

  function iconSvg() {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 18.5 18.5 5M9 5h9.5v9.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function renderZones() {
    $$(".js-zones").forEach((list) => {
      list.textContent = "";
      (config.zones || []).forEach((zone) => {
        const item = document.createElement("li");
        item.textContent = zone;
        list.appendChild(item);
      });
    });
  }

  function renderBudgetIncludes() {
    $$(".js-budget-includes").forEach((list) => {
      list.textContent = "";
      (config.budgetIncludes || []).forEach((entry) => {
        const item = document.createElement("li");
        item.textContent = entry;
        list.appendChild(item);
      });
    });
  }

  function createServiceCard(service, detailed) {
    const article = document.createElement("article");
    article.id = service.id;
    article.className = "card service-card reveal";

    const visual = document.createElement("div");
    visual.className = "visual-wrap";
    const image = document.createElement("img");
    image.src = service.image;
    image.alt = `${service.title}: imagen referencial que puedes reemplazar`;
    image.width = 1200;
    image.height = 900;
    image.loading = "lazy";
    const badge = document.createElement("span");
    badge.className = "reference-badge";
    badge.textContent = "Referencial";
    visual.append(image, badge);

    const body = document.createElement("div");
    body.className = "card-body";
    const marker = document.createElement("span");
    marker.className = "icon-mark";
    marker.innerHTML = iconSvg();
    const title = document.createElement("h3");
    title.textContent = service.title;
    const description = document.createElement("p");
    description.className = "text-muted";
    description.textContent = service.description;
    body.append(marker, title, description);

    if (detailed) {
      const list = document.createElement("ul");
      list.className = "check-list";
      (service.benefits || []).forEach((benefit) => {
        const item = document.createElement("li");
        item.textContent = benefit;
        list.appendChild(item);
      });
      const quote = document.createElement("a");
      quote.className = "text-link";
      quote.href = whatsappUrl(`el servicio de ${service.title}`);
      quote.target = "_blank";
      quote.rel = "noopener noreferrer";
      quote.textContent = "Cotizar este servicio";
      body.append(list, quote);
    } else {
      const more = document.createElement("a");
      more.className = "text-link";
      more.href = `servicios.html#${service.id}`;
      more.textContent = "Conocer el servicio";
      body.append(more);
    }

    article.append(visual, body);
    return article;
  }

  function renderServices() {
    $$(".js-services").forEach((container) => {
      const detailed = container.dataset.variant === "detail";
      container.textContent = "";
      (config.services || []).forEach((service) => container.appendChild(createServiceCard(service, detailed)));
    });
  }

  function createProjectCard(project, index) {
    const article = document.createElement("article");
    article.className = "card project-card reveal";
    article.dataset.categories = (project.categories || []).join("|");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.lightboxIndex = String(index);
    button.setAttribute("aria-label", `Ampliar imagen referencial de ${project.title}`);

    const visual = document.createElement("div");
    visual.className = "visual-wrap";
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `${project.title}: imagen referencial reemplazable`;
    image.width = 1200;
    image.height = 900;
    image.loading = "lazy";
    const badge = document.createElement("span");
    badge.className = "reference-badge";
    badge.textContent = "Referencial";
    visual.append(image, badge);

    const body = document.createElement("div");
    body.className = "card-body";
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = (project.categories || []).join(" · ");
    const title = document.createElement("h3");
    title.textContent = project.title;
    const text = document.createElement("p");
    text.className = "text-muted";
    text.textContent = project.description;
    body.append(meta, title, text);
    button.append(visual, body);
    article.appendChild(button);
    return article;
  }

  function renderProjects() {
    $$(".js-projects").forEach((grid) => {
      grid.textContent = "";
      (config.projects || []).forEach((project, index) => grid.appendChild(createProjectCard(project, index)));
    });
  }

  function renderTestimonials() {
    $$(".js-testimonials").forEach((container) => {
      container.textContent = "";
      const items = config.testimonials || [];
      if (!items.length) {
        const note = document.createElement("p");
        note.className = "placeholder-note";
        note.textContent = "Aquí podrás añadir reseñas reales cuando tengas autorización de tus clientes.";
        container.appendChild(note);
        return;
      }
      items.forEach((item) => {
        const article = document.createElement("article");
        article.className = "card testimonial reveal";
        const body = document.createElement("div");
        body.className = "card-body";
        const quote = document.createElement("p");
        quote.textContent = `“${item.quote}”`;
        const name = document.createElement("strong");
        name.textContent = item.name;
        body.append(quote, name);
        article.appendChild(body);
        container.appendChild(article);
      });
    });
  }

  function setupFilters() {
    $$(".filters").forEach((group) => {
      const target = $(group.dataset.target || ".js-projects");
      if (!target) return;
      $$("button[data-filter]", group).forEach((button) => {
        button.addEventListener("click", () => {
          const filter = button.dataset.filter;
          $$("button[data-filter]", group).forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
          $$(".project-card", target).forEach((card) => {
            const categories = (card.dataset.categories || "").split("|");
            card.hidden = filter !== "Todos" && !categories.includes(filter);
          });
        });
      });
    });
  }

  function setupLightbox() {
    const lightbox = $(".lightbox");
    if (!lightbox) return;
    const image = $(".lightbox img", lightbox);
    const title = $(".lightbox-title", lightbox);
    const meta = $(".lightbox-meta", lightbox);
    const closeButton = $(".lightbox-close", lightbox);
    let lastFocus = null;

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocus) lastFocus.focus();
    };

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-lightbox-index]");
      if (!trigger) return;
      const project = (config.projects || [])[Number(trigger.dataset.lightboxIndex)];
      if (!project) return;
      lastFocus = trigger;
      image.src = project.image;
      image.alt = project.title;
      title.textContent = project.title;
      meta.textContent = (project.categories || []).join(" · ");
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      closeButton.focus();
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.closest(".lightbox-close")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const focusable = $$("button, [href]", lightbox).filter((item) => !item.hidden);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function setupComparison() {
    $$(".comparison").forEach((comparison) => {
      const input = $(".compare-handle", comparison);
      const after = $(".after", comparison);
      const line = $(".compare-line", comparison);
      if (!input || !after || !line) return;
      const update = () => {
        const value = Number(input.value);
        after.style.width = `${value}%`;
        line.style.left = `${value}%`;
      };
      input.addEventListener("input", update);
      update();
    });
  }

  function setupAccordions() {
    $$(".accordion button").forEach((button, index) => {
      const panel = button.nextElementSibling;
      if (!panel) return;
      const panelId = panel.id || `faq-panel-${index}`;
      panel.id = panelId;
      button.setAttribute("aria-controls", panelId);
      panel.hidden = true;
      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
      });
    });
  }

  function setupReveals() {
    const revealElements = $$(".reveal, .section-head, .quote-flow-card");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealElements.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
  }

  function setupContactForm() {
    const form = $("#quoteForm");
    if (!form) return;
    const fields = ["name", "phone", "email", "zone", "projectType", "measurements", "visit", "message"];

    const setError = (name, message) => {
      const error = form.querySelector(`[data-error-for="${name}"]`);
      if (error) error.textContent = message || "";
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      fields.forEach((field) => setError(field, ""));
      const data = new FormData(form);
      if (escapeText(data.get("website"))) return;
      if (Date.now() - lastSubmitAt < 6000) {
        setError("message", "Espera unos segundos antes de enviar otra solicitud.");
        return;
      }

      const name = escapeText(data.get("name"));
      const phone = escapeText(data.get("phone"));
      const email = escapeText(data.get("email"));
      const zone = escapeText(data.get("zone"));
      const projectType = escapeText(data.get("projectType"));
      const measurements = escapeText(data.get("measurements"));
      const visit = escapeText(data.get("visit"));
      const message = escapeText(data.get("message"));
      let valid = true;

      if (name.length < 2 || name.length > 80) { valid = false; setError("name", "Ingresa tu nombre completo."); }
      if (!/^[0-9+()\s-]{7,20}$/.test(phone)) { valid = false; setError("phone", "Ingresa un teléfono o WhatsApp válido."); }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { valid = false; setError("email", "Ingresa un correo válido o déjalo vacío."); }
      if (zone.length < 2 || zone.length > 80) { valid = false; setError("zone", "Indica tu distrito, ciudad o provincia."); }
      if (!projectType) { valid = false; setError("projectType", "Selecciona el servicio que te interesa."); }
      if (measurements.length > 120) { valid = false; setError("measurements", "Usa menos de 120 caracteres."); }
      if (!visit) { valid = false; setError("visit", "Indica si necesitas visita técnica."); }
      if (message.length < 8 || message.length > 700) { valid = false; setError("message", "Cuéntanos un poco más de tu proyecto."); }
      if (!valid) return;

      lastSubmitAt = Date.now();
      const whatsappMessage = [
        "Hola AKATEX, deseo una cotización.",
        `Nombre: ${name}`,
        `Teléfono/WhatsApp: ${phone}`,
        email ? `Correo: ${email}` : "Correo: no indicado",
        `Zona: ${zone}`,
        `Servicio: ${projectType}`,
        measurements ? `Medidas aproximadas: ${measurements}` : "Medidas aproximadas: por definir",
        `¿Visita técnica?: ${visit}`,
        `Detalle: ${message}`,
        "Puedo enviar fotos del espacio por este chat."
      ].join("\n");
      window.open(whatsappUrl(whatsappMessage), "_blank", "noopener,noreferrer");
    });
  }

  function setupCanonicalAndSchema() {
    const canonical = $('link[rel="canonical"]');
    if (!config.siteUrl) {
      if (canonical) canonical.removeAttribute("href");
      return;
    }
    const cleanBase = config.siteUrl.replace(/\/$/, "");
    const page = window.location.pathname.split("/").pop() || "index.html";
    if (canonical) canonical.href = `${cleanBase}/${page}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    setGlobalData();
    setupNav();
    renderZones();
    renderBudgetIncludes();
    renderServices();
    renderProjects();
    renderTestimonials();
    setupFilters();
    setupLightbox();
    setupComparison();
    setupAccordions();
    setupContactForm();
    setupCanonicalAndSchema();
    setupReveals();
  });
})();
