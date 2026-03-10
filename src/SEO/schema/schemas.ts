// ─── 1. PERSON SCHEMA ────────────────────────────────────────────────────────
// Used on: Home page
// Purpose: Tells Google who you are — your name, title, skills, social links.
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vijay Wade",
  url: "https://www.linkedin.com/in/vijaywade/",
  image: "https://www.linkedin.com/in/vijaywade/",
  jobTitle: [
    "Founder & Agile Consultant",
    "Agile Coach",
    "Leadership Mentor",
    "Scrum Master",
    "Kanban Trainer",
  ],
  description:
    "Founder at AgileWaters Consulting and Recrui8. Agile coach and leadership mentor with 20+ years of experience helping teams build better products through Agile thinking.",
  sameAs: [
    "https://www.linkedin.com/in/vijaywade/",
    "https://x.com/WadeVijay",
    "https://www.facebook.com/vijay.wade.3",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  email: "vijay.wade@gmail.com",
  knowsAbout: [
    "Agile Methodology",
    "Scrum",
    "Kanban",
    "SAFe",
    "Product Management",
    "Organizational Agility",
    "Leadership Coaching",
    "Agile Transformation",
    "Digital Transformation",
    "Entrepreneurship",
    "Team Empowerment",
    "Servant Leadership",
  ],
};

// ─── 2. WEBSITE SCHEMA ───────────────────────────────────────────────────────
// Used on: Home page (alongside personSchema)
// Purpose: Describes your website to Google.
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://www.linkedin.com/in/vijaywade/",
  name: "Vijay Wade | Agile Coach & Founder",
  description:
    "Portfolio of Vijay Wade — Founder at AgileWaters Consulting and Recrui8. Agile coach and leadership mentor helping teams build better products through Agile thinking.",
  inLanguage: "en-IN",
};
