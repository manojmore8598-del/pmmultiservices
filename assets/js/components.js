/**
 * Reusable UI Components for P M Multi Services
 * Renders shared Header, Footer, Floating Action Buttons, Service Cards, Gallery, and Business Hours.
 */

(function (window) {
  "use strict";

  const cfg = window.PM_CONFIG;

  function buildWhatsAppUrl(serviceName) {
    if (!serviceName) {
      const genericMsg = "Hello P M Multi Services, I would like to enquire about your services.";
      return `${cfg.contact.whatsappBaseUrl}?text=${encodeURIComponent(genericMsg)}`;
    }
    const msg = `Hello P M Multi Services, I need assistance regarding ${serviceName}. Please share the details.`;
    return `${cfg.contact.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
  }

  function getCurrentPage() {
    const path = window.location.pathname.split("/").pop();
    return path === "" ? "index.html" : path.toLowerCase();
  }

  function renderHeader() {
    const target = document.getElementById("site-header");
    if (!target) return;

    const current = getCurrentPage();
    const navItems = [
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "about.html" },
      { label: "Our Services", href: "services.html" },
      { label: "Gallery", href: "gallery.html" },
      { label: "Contact Us", href: "contact.html" }
    ];

    const navHtml = navItems
      .map((item) => {
        const isActive = current === item.href ? "active" : "";
        return `<li class="nav-item"><a class="nav-link ${isActive}" href="${item.href}">${item.label}</a></li>`;
      })
      .join("");

    target.innerHTML = `
      <div class="tricolour-bar" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="top-info-bar d-none d-lg-block">
        <div class="container d-flex justify-content-between align-items-center">
          <div>
            <i class="fa-solid fa-location-dot text-warning me-1"></i>
            ${cfg.contact.shortLocation}
          </div>
          <div class="d-flex align-items-center gap-4">
            <a href="${cfg.contact.mobileHref}"><i class="fa-solid fa-phone me-1"></i> ${cfg.contact.mobileDisplay}</a>
            <a href="${cfg.contact.landlineHref}"><i class="fa-solid fa-tty me-1"></i> ${cfg.contact.landlineDisplay}</a>
            <a href="${cfg.contact.emailHref}"><i class="fa-solid fa-envelope me-1"></i> ${cfg.contact.email}</a>
          </div>
        </div>
      </div>
      <nav class="navbar navbar-expand-lg navbar-light site-navbar" aria-label="Primary Navigation">
        <div class="container">
          <a class="navbar-brand brand-wrap" href="index.html">
            <img src="${cfg.logoPath}" alt="${cfg.businessName} Logo" class="brand-logo" width="54" height="54">
            <div>
              <span class="brand-title">${cfg.businessName}</span>
              <span class="brand-subtitle">${cfg.shortBrandSubtitle}</span>
            </div>
          </a>
          <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNavbar">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
              ${navHtml}
            </ul>
            <div class="header-cta-group">
              <a href="${cfg.contact.mobileHref}" class="btn btn-pm-primary btn-sm-nav">
                <i class="fa-solid fa-phone me-1"></i> Call Now
              </a>
              <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-pm-whatsapp btn-sm-nav">
                <i class="fa-brands fa-whatsapp me-1"></i> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    const target = document.getElementById("site-footer");
    if (!target) return;

    target.innerHTML = `
      <div class="tricolour-bar" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="site-footer">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4 col-md-6">
              <div class="d-flex align-items-center gap-3 mb-3">
                <img src="${cfg.logoPath}" alt="${cfg.businessName} Logo" class="footer-brand-logo" width="62" height="62" loading="lazy">
                <div>
                  <h5 class="mb-0 pb-0 border-0" style="padding-bottom:0 !important;">${cfg.businessName}</h5>
                  <small class="text-white-50">${cfg.shortBrandSubtitle}</small>
                </div>
              </div>
              <p class="small mb-3">
                Customer-focused digital service assistance centre in Savata Nagar, CIDCO, Nashik with 14 years of experience helping citizens with government online applications, documentation, and digital services.
              </p>
              <a href="${cfg.contact.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-pm-saffron">
                <i class="fa-solid fa-diamond-turn-right me-1"></i> Get Directions
              </a>
            </div>

            <div class="col-lg-2 col-md-6">
              <h5>Quick Links</h5>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="services.html">Our Services</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6">
              <h5>Our Services</h5>
              <ul class="footer-links">
                <li><a href="services.html#passport">Passport</a></li>
                <li><a href="services.html#pan-card">PAN Card</a></li>
                <li><a href="services.html#aadhaar-card">Aadhaar</a></li>
                <li><a href="services.html#shop-act">Shop Act</a></li>
                <li><a href="services.html#udyam-aadhaar">Udyam Aadhaar</a></li>
                <li><a href="services.html#gst-registration">GST</a></li>
                <li><a href="services.html#educational-certificates">Educational Certificates</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6">
              <h5>Contact</h5>
              <ul class="footer-contact-list">
                <li>
                  <i class="fa-solid fa-mobile-screen-button"></i>
                  <a href="${cfg.contact.mobileHref}">${cfg.contact.mobileDisplay}</a>
                </li>
                <li>
                  <i class="fa-solid fa-phone"></i>
                  <a href="${cfg.contact.landlineHref}">${cfg.contact.landlineDisplay}</a>
                </li>
                <li>
                  <i class="fa-solid fa-envelope"></i>
                  <a href="${cfg.contact.emailHref}">${cfg.contact.email}</a>
                </li>
                <li>
                  <i class="fa-solid fa-location-dot"></i>
                  <span>${cfg.contact.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <div>Copyright &copy; 2026 ${cfg.businessName}. All Rights Reserved.</div>
            <div class="d-flex flex-wrap justify-content-center gap-3">
              <a href="privacy-policy.html">Privacy Policy</a>
              <span class="text-white-50">|</span>
              <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
              <span class="text-white-50">|</span>
              <a href="refund-policy.html">Refund &amp; Cancellation Policy</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderFloatingButtons() {
    if (document.getElementById("pm-floating-actions")) return;
    const div = document.createElement("div");
    div.id = "pm-floating-actions";
    div.className = "floating-actions";
    div.innerHTML = `
      <a href="${cfg.contact.mobileHref}" class="float-btn float-btn-call d-lg-none" aria-label="Call P M Multi Services" title="Call ${cfg.contact.mobileDisplay}">
        <i class="fa-solid fa-phone"></i>
      </a>
      <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="float-btn float-btn-whatsapp" aria-label="Chat on WhatsApp" title="WhatsApp Us">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
    `;
    document.body.appendChild(div);
  }

  function renderServicesGrid(containerId, filterCategory = "all", searchQuery = "") {
    const container = document.getElementById(containerId);
    if (!container) return;

    const q = searchQuery.trim().toLowerCase();
    const list = cfg.services.filter((s) => {
      const catMatch = filterCategory === "all" || s.category === filterCategory;
      const textMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <div class="text-center py-5 bg-white rounded-3 border">
            <i class="fa-solid fa-magnifying-glass fa-2x text-muted mb-2"></i>
            <h4 class="h5 mb-1">No matching services found</h4>
            <p class="text-muted small mb-3">Try a different keyword or contact us directly on WhatsApp for custom assistance.</p>
            <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-pm-whatsapp btn-sm">
              <i class="fa-brands fa-whatsapp me-1"></i> Enquire on WhatsApp
            </a>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map(
        (service) => `
        <div class="col-xl-3 col-lg-4 col-md-6" id="${service.id}">
          <div class="service-card">
            <div class="service-icon" aria-hidden="true">
              <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.shortDesc}</p>
            <a href="${buildWhatsAppUrl(service.title)}" target="_blank" rel="noopener noreferrer" class="btn btn-pm-whatsapp btn-enquire">
              <i class="fa-brands fa-whatsapp me-1"></i> Enquire Now
            </a>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderGallery(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = cfg.gallery
      .map(
        (item, idx) => `
        <div class="col-md-4">
          <div class="gallery-card" role="button" tabindex="0" data-gallery-index="${idx}" aria-label="View ${item.title}">
            <div class="gallery-img-wrap ${item.contain ? "contain-img" : ""}">
              <img src="${item.src}" alt="${item.alt}" loading="lazy">
              <span class="gallery-zoom-badge" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
            </div>
            <div class="gallery-caption">
              <h4>${item.title}</h4>
              <p>${item.caption}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderBusinessHours(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const bh = cfg.businessHours;
    if (bh.configured && Array.isArray(bh.schedule) && bh.schedule.length > 0) {
      const rows = bh.schedule
        .map(
          (row) => `
          <div class="d-flex justify-content-between py-2 border-bottom">
            <span class="fw-semibold">${row.days}</span>
            <span class="text-muted">${row.time}</span>
          </div>
        `
        )
        .join("");
      container.innerHTML = rows;
    } else {
      container.innerHTML = `
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <h4 class="h5 mb-1"><i class="fa-regular fa-clock text-warning me-2"></i>Visit &amp; Availability</h4>
            <p class="text-muted mb-0">${bh.unconfiguredNotice}</p>
          </div>
          <div class="d-flex flex-wrap gap-2 flex-shrink-0">
            <a href="${cfg.contact.mobileHref}" class="btn btn-pm-primary btn-sm">
              <i class="fa-solid fa-phone me-1"></i> Call ${cfg.contact.mobileDisplay}
            </a>
            <a href="${buildWhatsAppUrl("Office Timings & Visit")}" target="_blank" rel="noopener noreferrer" class="btn btn-pm-whatsapp btn-sm">
              <i class="fa-brands fa-whatsapp me-1"></i> Check on WhatsApp
            </a>
          </div>
        </div>
      `;
    }
  }

  function ensureLightboxMarkup() {
    if (document.getElementById("pm-lightbox")) return;
    const modal = document.createElement("div");
    modal.id = "pm-lightbox";
    modal.className = "pm-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Image preview");
    modal.innerHTML = `
      <button type="button" class="pm-lightbox-close" id="pm-lb-close" aria-label="Close preview"><i class="fa-solid fa-xmark"></i></button>
      <button type="button" class="pm-lightbox-prev" id="pm-lb-prev" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
      <div class="pm-lightbox-inner">
        <img src="" alt="" class="pm-lightbox-img" id="pm-lb-img">
        <div class="pm-lightbox-caption" id="pm-lb-caption"></div>
      </div>
      <button type="button" class="pm-lightbox-next" id="pm-lb-next" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
    `;
    document.body.appendChild(modal);
  }

  window.PM_UI = {
    buildWhatsAppUrl,
    renderHeader,
    renderFooter,
    renderFloatingButtons,
    renderServicesGrid,
    renderGallery,
    renderBusinessHours,
    ensureLightboxMarkup
  };
})(window);
