/**
 * Centralized Brand & Business Configuration
 * ------------------------------------------
 * Swap out the placeholder business name, contact details, WhatsApp number,
 * and service metadata here to update the entire platform at once.
 */

export const BRAND_CONFIG = {
  /** Primary display name (easy to swap once registered name is confirmed) */
  name: "Donbrus Fab",
  /** Short uppercase mark for navbar/footer badges */
  shortMark: "DF",
  /** Full legal / descriptive title */
  legalName: "Donbrus Fab Engineering & Construction",
  /** Tagline */
  tagline: "Precision Aluminum Fabrication & End-to-End Building Engineering",
  /** Primary location & service coverage */
  location: {
    city: "Yenagoa",
    country: "Nigeria",
    address: "Yenagoa, Bayelsa",
    serviceAreas: [
      "Yenagoa, Bayelsa",
      "Delta State",
      "Port Harcourt",
      "Nationwide Projects",
    ],
  },
  /** Direct contact channels */
  contact: {
    /** WhatsApp number in international format without '+' or spaces */
    whatsappNumber: "2348100765881",
    /** Formatted phone display */
    phoneDisplay: "+234 810 076 5881",
    email: "ikodesambrose@gmail.com",
    hours: "Mon – Sat · 8:00 AM – 6:00 PM WAT",
  },
  /** Lead Engineer & Founder credentials */
  leadership: {
    title: "Principal Fabricator & Qualified Electrical Engineer",
    summary:
      "Combining precision architectural metalwork with certified electrical engineering and full-site construction management.",
  },
  /** SEO & Social */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://donbrusfab.ng",
} as const;
