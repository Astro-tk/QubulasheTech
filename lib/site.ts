/**
 * Central site configuration: identity, contact details, navigation.
 * All values below come from the client's supplied content.
 */

export const site = {
  name: "Qubulashe Tech Innovations",
  shortName: "Qubulashe",
  // Replace with the production domain once the site is deployed.
  url: "https://qubulashe.com",
  tagline: "Technology Solutions for Business & Community",
  description:
    "Qubulashe Tech Innovations is a technology company based in Dutywa, Eastern Cape. We provide affordable technology solutions, internet services, and digital skills training for rural communities and small businesses.",

  // --- Contact details (supplied by the client) ---
  email: "Sisonkesochy21@gmail.com",
  whatsapp: {
    display: "073 9142 658",
    // International format for wa.me deep links (South Africa +27, leading 0 dropped)
    link: "https://wa.me/27739142658",
  },
  location: "Dutywa, Eastern Cape",
  serviceArea: "Dutywa and surrounding areas",
  hours: "Monday to Saturday, 8:00 AM to 5:00 PM",
} as const;

/** Primary navigation shared by the header and footer. */
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Contact", href: "/contact" },
] as const;
