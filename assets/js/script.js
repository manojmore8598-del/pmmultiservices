/**
 * Main Interactive Script for P M Multi Services
 * Handles shared UI initialization, sticky header, service filters, gallery lightbox, and contact form validation.
 */

(function (window, document) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const cfg = window.PM_CONFIG;
    const ui = window.PM_UI;

    if (!cfg || !ui) return;

    // 1. Render shared header, footer, and floating action buttons
    ui.renderHeader();
    ui.renderFooter();
    ui.renderFloatingButtons();

    // 2. Sticky header shadow on scroll
    const header = document.getElementById("site-header");
    function handleScroll() {
      if (!header) return;
      if (window.scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // 3. Render dynamic grids where present on the page
    if (document.getElementById("home-services-grid")) {
      ui.renderServicesGrid("home-services-grid");
    }
    if (document.getElementById("services-page-grid")) {
      ui.renderServicesGrid("services-page-grid");
      initServiceFilters();
    }
    if (document.getElementById("home-gallery-grid")) {
      ui.renderGallery("home-gallery-grid");
      initGalleryLightbox();
    }
    if (document.getElementById("gallery-page-grid")) {
      ui.renderGallery("gallery-page-grid");
      initGalleryLightbox();
    }
    if (document.getElementById("business-hours-container")) {
      ui.renderBusinessHours("business-hours-container");
    }

    // 4. Populate dynamic policy placeholders if present
    document.querySelectorAll("[data-policy-field]").forEach(function (el) {
      const key = el.getAttribute("data-policy-field");
      if (cfg.policyConfig && cfg.policyConfig[key]) {
        el.textContent = cfg.policyConfig[key];
      }
    });

    // 5. Populate service dropdown on contact page
    const serviceSelect = document.getElementById("enquiryService");
    if (serviceSelect) {
      cfg.services.forEach(function (svc) {
        const opt = document.createElement("option");
        opt.value = svc.title;
        opt.textContent = svc.title;
        serviceSelect.appendChild(opt);
      });
    }

    // 6. Initialize Contact Form validation & submission
    initContactForm();
  });

  function initServiceFilters() {
    let activeCategory = "all";
    const filterButtons = document.querySelectorAll("[data-service-filter]");
    const searchInput = document.getElementById("serviceSearchInput");

    function update() {
      const query = searchInput ? searchInput.value : "";
      window.PM_UI.renderServicesGrid("services-page-grid", activeCategory, query);
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        activeCategory = btn.getAttribute("data-service-filter") || "all";
        update();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", update);
    }
  }

  function initGalleryLightbox() {
    const cfg = window.PM_CONFIG;
    window.PM_UI.ensureLightboxMarkup();

    const modal = document.getElementById("pm-lightbox");
    const imgEl = document.getElementById("pm-lb-img");
    const capEl = document.getElementById("pm-lb-caption");
    const closeBtn = document.getElementById("pm-lb-close");
    const prevBtn = document.getElementById("pm-lb-prev");
    const nextBtn = document.getElementById("pm-lb-next");

    let currentIndex = 0;

    function showImage(index) {
      const total = cfg.gallery.length;
      currentIndex = (index + total) % total;
      const item = cfg.gallery[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      capEl.innerHTML = `<strong>${item.title}</strong><br><span class="small text-white-50">${item.caption}</span>`;
    }

    function openLightbox(index) {
      showImage(index);
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", function (e) {
      const card = e.target.closest("[data-gallery-index]");
      if (card) {
        const idx = parseInt(card.getAttribute("data-gallery-index"), 10);
        if (!isNaN(idx)) openLightbox(idx);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showImage(currentIndex - 1);
      if (e.key === "ArrowRight") showImage(currentIndex + 1);
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () {
      showImage(currentIndex - 1);
    });
    nextBtn.addEventListener("click", function () {
      showImage(currentIndex + 1);
    });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeLightbox();
    });
  }

  function initContactForm() {
    const form = document.getElementById("contactEnquiryForm");
    if (!form) return;

    const feedback = document.getElementById("contactFormFeedback");
    const cfg = window.PM_CONFIG;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameEl = document.getElementById("enquiryName");
      const phoneEl = document.getElementById("enquiryPhone");
      const emailEl = document.getElementById("enquiryEmail");
      const serviceEl = document.getElementById("enquiryService");
      const messageEl = document.getElementById("enquiryMessage");

      const name = nameEl.value.trim();
      const phone = phoneEl.value.replace(/\D/g, "");
      const email = emailEl.value.trim();
      const service = serviceEl.value;
      const message = messageEl.value.trim();

      let valid = true;

      if (name.length < 2) {
        nameEl.classList.add("is-invalid");
        valid = false;
      } else {
        nameEl.classList.remove("is-invalid");
      }

      if (phone.length < 10 || phone.length > 12) {
        phoneEl.classList.add("is-invalid");
        valid = false;
      } else {
        phoneEl.classList.remove("is-invalid");
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailEl.classList.add("is-invalid");
        valid = false;
      } else {
        emailEl.classList.remove("is-invalid");
      }

      if (!service) {
        serviceEl.classList.add("is-invalid");
        valid = false;
      } else {
        serviceEl.classList.remove("is-invalid");
      }

      if (message.length < 5) {
        messageEl.classList.add("is-invalid");
        valid = false;
      } else {
        messageEl.classList.remove("is-invalid");
      }

      if (!valid) {
        feedback.innerHTML = `<div class="alert alert-danger py-2 mb-0">Please fill in all required fields accurately.</div>`;
        return;
      }

      const waLines = [
        `Hello P M Multi Services,`,
        `Name: ${name}`,
        `Mobile: ${phone}`,
        email ? `Email: ${email}` : null,
        `Service Needed: ${service}`,
        `Details: ${message}`
      ].filter(Boolean);

      const waUrl = `${cfg.contact.whatsappBaseUrl}?text=${encodeURIComponent(waLines.join("\n"))}`;

      feedback.innerHTML = `
        <div class="alert alert-success py-3 mb-0">
          <strong>Enquiry Ready!</strong> Redirecting you to WhatsApp to send your enquiry directly to P M Multi Services.
          <div class="mt-2">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-pm-whatsapp">
              <i class="fa-brands fa-whatsapp me-1"></i> Open WhatsApp Now
            </a>
          </div>
        </div>
      `;

      window.open(waUrl, "_blank", "noopener,noreferrer");
      form.reset();
    });
  }
})(window, document);
