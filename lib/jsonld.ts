import { siteContent } from "@/content/site";

// The Person record is the same on both pages: the current title and
// organisation (founder of Rusokh) and the credentials are facts, not copy, so they do not change
// with the language. The Arabic name rides along as an alternate.
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yousef Alshuwayi",
  alternateName: "يوسف الشويعي",
  jobTitle: "AI Engineer, Founder of Rusokh",
  worksFor: { "@type": "Organization", name: "Rusokh", url: "https://rusokh.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Imam Muhammad ibn Saud Islamic University" },
  url: siteContent.url,
  email: "mailto:yousefalshuwayi@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
  sameAs: ["https://linkedin.com/in/yousefalshuwayi", "https://github.com/Yousef4Git"],
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "AWS Certified Solutions Architect - Associate, Amazon Web Services Training and Certification", credentialCategory: "certification" },
    { "@type": "EducationalOccupationalCredential", name: "Certified Data Management Professional (CDMP) - Associate", credentialCategory: "certification" },
    { "@type": "EducationalOccupationalCredential", name: "Agentic AI Bootcamp, SDA Academy", credentialCategory: "certificate" },
    { "@type": "EducationalOccupationalCredential", name: "AWS Certified AI Business Strategist (Early Adopter), Amazon Web Services Training and Certification", credentialCategory: "certification" },
  ],
};
