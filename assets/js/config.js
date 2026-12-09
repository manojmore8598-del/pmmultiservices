/**
 * Centralized Business Configuration
 * P M Multi Services - Aple Sarkar Sewa Kendra & Swaraj Multi Services
 * Update contact info, services, business hours, or policy notes in this single file.
 */

window.PM_CONFIG = {
  businessName: "P M Multi Services",
  fullBrandName: "P M Multi Services – Aple Sarkar Sewa Kendra & Swaraj Multi Services",
  shortBrandSubtitle: "Aple Sarkar Sewa Kendra & Swaraj Multi Services",
  marathiHeading: "आपले सरकार सेवा केंद्र",
  taglineMarathi: "१४ वर्षांचा यशस्वी प्रवास… तुमचा विश्वास हीच आमची खरी कमाई!",
  supportingMarathi: "कामाची हमी, जलद सेवेची तत्परता आणि विश्वासाची खात्री!",
  ownerName: "Prashant Mandale",
  experienceYears: "14 Years",
  websiteUrl: "https://pmmultiservices.in",
  logoPath: "assets/images/logo.png",

  contact: {
    mobileDisplay: "9922624871",
    mobileHref: "tel:+919922624871",
    landlineDisplay: "0253-4034905",
    landlineHref: "tel:02534034905",
    email: "savatanagarsetu@gmail.com",
    emailHref: "mailto:savatanagarsetu@gmail.com",
    whatsappNumber: "919922624871",
    whatsappBaseUrl: "https://wa.me/919922624871",
    address: "Shop No. 13, Lotus Park, Near Bank of Baroda, Ambad Link Road, Savata Nagar, CIDCO, Nashik, Maharashtra – 422008.",
    shortLocation: "Savata Nagar, CIDCO, Nashik, Maharashtra",
    googleMapsUrl: "https://share.google/X0gbHAEhpkhm355XJ",
    googleMapsEmbedQuery: "Lotus Park, Near Bank of Baroda, Ambad Link Road, Savata Nagar, CIDCO, Nashik, Maharashtra 422008"
  },

  /**
   * Configurable Business Hours
   * Set `configured: true` and populate `schedule` once official timings are finalized.
   * Example entry: { days: "Monday – Saturday", time: "10:00 AM – 7:00 PM" }
   */
  businessHours: {
    configured: false,
    unconfiguredNotice: "Official business hours will be updated here shortly. Please call or WhatsApp us before visiting to confirm availability.",
    schedule: []
  },

  /**
   * Configurable Policy Parameters (Pending Business Approval)
   * Update these strings when specific refund windows or fee terms are approved.
   */
  policyConfig: {
    refundProcessingTimeline: "As per verification and business approval timeline (to be confirmed at the time of request).",
    cancellationEligibilityNote: "Cancellation requests should be communicated before application submission or portal fee payment.",
    serviceChargesNote: "Applicable service assistance charges depend on the stage of work completed and are communicated transparently."
  },

  /**
   * Configurable Social Links (Leave empty string if not applicable)
   */
  socialLinks: {
    facebook: "",
    instagram: "",
    googleBusiness: "https://share.google/X0gbHAEhpkhm355XJ"
  },

  /**
   * All 16 Main Services
   */
  services: [
    {
      id: "passport",
      title: "Passport Services",
      category: "identity",
      icon: "fa-solid fa-passport",
      shortDesc: "Assistance with new passport applications, renewals, appointment booking, and document checklist guidance."
    },
    {
      id: "pan-card",
      title: "PAN Card Services",
      category: "identity",
      icon: "fa-solid fa-id-card",
      shortDesc: "Support for new PAN card application, name or date-of-birth corrections, and reprint assistance."
    },
    {
      id: "aadhaar-card",
      title: "Aadhaar Card Services",
      category: "identity",
      icon: "fa-solid fa-address-card",
      shortDesc: "Guidance for Aadhaar online updates, PVC card order, status tracking, and related documentation support."
    },
    {
      id: "shop-act",
      title: "Shop Act Registration",
      category: "business",
      icon: "fa-solid fa-store",
      shortDesc: "End-to-end online filing assistance for Maharashtra Gumasta / Shop Act registration and updates."
    },
    {
      id: "udyam-aadhaar",
      title: "Udyam Aadhaar / MSME Registration",
      category: "business",
      icon: "fa-solid fa-industry",
      shortDesc: "Online MSME / Udyam registration assistance for small businesses, traders, and service enterprises."
    },
    {
      id: "gst-registration",
      title: "GST Registration",
      category: "business",
      icon: "fa-solid fa-file-invoice-dollar",
      shortDesc: "Documentation preparation and online application assistance for new GST registration."
    },
    {
      id: "caste-certificate",
      title: "Caste Certificate",
      category: "certificates",
      icon: "fa-solid fa-certificate",
      shortDesc: "Form filling, document verification guidance, and online submission support for Caste Certificate."
    },
    {
      id: "caste-validity",
      title: "Caste Validity Certificate",
      category: "certificates",
      icon: "fa-solid fa-award",
      shortDesc: "Structured assistance for online Caste Validity application filing and supporting document compilation."
    },
    {
      id: "income-certificate",
      title: "Income Certificate",
      category: "certificates",
      icon: "fa-solid fa-indian-rupee-sign",
      shortDesc: "Online application assistance for Income Certificate required for scholarships, admissions, and schemes."
    },
    {
      id: "non-creamy-layer",
      title: "Non-Creamy Layer Certificate",
      category: "certificates",
      icon: "fa-solid fa-file-shield",
      shortDesc: "Complete documentation checklist and online submission support for Non-Creamy Layer Certificate."
    },
    {
      id: "central-caste",
      title: "Central Caste Certificate",
      category: "certificates",
      icon: "fa-solid fa-landmark",
      shortDesc: "Assistance with online application filing for Central Government format Caste Certificate."
    },
    {
      id: "educational-certificates",
      title: "Educational Certificates",
      category: "certificates",
      icon: "fa-solid fa-graduation-cap",
      shortDesc: "Online support for domicile, nationality, scholarship forms, and education-related certificates."
    },
    {
      id: "food-licence",
      title: "Food Licence",
      category: "business",
      icon: "fa-solid fa-utensils",
      shortDesc: "FSSAI Basic registration and food business licence online application assistance."
    },
    {
      id: "police-verification",
      title: "Police Verification",
      category: "other",
      icon: "fa-solid fa-shield-halved",
      shortDesc: "Online application assistance for Police Clearance / Character Verification certificates."
    },
    {
      id: "life-certificate",
      title: "Life Certificate",
      category: "other",
      icon: "fa-solid fa-heart-pulse",
      shortDesc: "Digital Life Certificate (Jeevan Pramaan) assistance for pensioners with convenient support."
    },
    {
      id: "other-govt-services",
      title: "Other Government Online Services",
      category: "other",
      icon: "fa-solid fa-globe",
      shortDesc: "Assistance with Voter ID, Ration Card services, Gazette, Rent Agreement/Notary support, and online forms."
    }
  ],

  /**
   * Actual Supplied Business Photographs & Brand Media
   */
  gallery: [
    {
      src: "assets/images/office-1.jpg",
      title: "P M Multi Services – Office Front",
      caption: "Our service centre at Shop No. 13, Lotus Park, Savata Nagar, CIDCO, Nashik.",
      alt: "Exterior view of P M Multi Services Aple Sarkar Sewa Kendra office in Savata Nagar, CIDCO, Nashik",
      contain: false
    },
    {
      src: "assets/images/logo.png",
      title: "Official Business Emblem",
      caption: "Aple Sarkar Sewa Kendra – 14 Years of Trusted Service, Director Prashant Mandale.",
      alt: "P M Multi Services Aple Sarkar Sewa Kendra official circular logo",
      contain: true
    },
    {
      src: "assets/images/aple-sarkar-banner.jpg",
      title: "Aple Sarkar Digital Services",
      caption: "Dedicated citizen-focused assistance for online documentation and digital services.",
      alt: "Aple Sarkar Sewa Kendra digital service banner",
      contain: true
    }
  ]
};
