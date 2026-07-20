/**
 * Central site configuration: identity, contact details, navigation, socials.
 * Swap these values to rebrand or update contact info in one place.
 */

export const site = {
  name: "Qubulashe Tech Innovations",
  shortName: "Qubulashe",
  // Used for metadataBase / canonical URLs — replace with the production domain.
  url: "https://qubulashe.com",
  tagline: "AI and software that moves African growth forward.",
  description:
    "Qubulashe Tech Innovations crafts cutting-edge AI and software solutions that drive growth across African markets, helping startups scale and building resilient tech ecosystems.",

  // --- Contact details (placeholder — replace with real company details) ---
  email: "hello@qubulashe.com",
  phone: "+27 11 000 0000",
  address: {
    line1: "Innovation House, 42 Jan Smuts Ave",
    line2: "Rosebank, Johannesburg 2196",
    country: "South Africa",
  },

  // --- Social links (placeholder handles — replace as needed) ---
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X (Twitter)", href: "https://x.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
} as const;

/** Primary navigation shared by the header and footer. */
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
