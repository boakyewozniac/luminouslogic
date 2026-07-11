/**
 * ============================================================================
 * SITE CONFIGURATION
 * ============================================================================
 * This is the ONLY file you need to edit to customize the site for your own use.
 * All branding, personal info, social links, and site metadata are defined here.
 *
 * After editing this file, restart the dev server to see changes.
 * ============================================================================
 */

import type { ContactCardTitle } from "@/components/contact-card";

export const siteConfig = {
  /** Site name used in metadata, logo, and branding */
  name: "Power to the Photo",

  /** Tagline shown alongside name (e.g. "Photo", "Photography") */
  tagline: "",

  /** Your role/title shown in profile cards and footer */
  role: "Challengin Narratives Through Authentic Imagery",

  /** Short bio shown on the home page profile card */
  bio: "ower to the Photo is dedicated to capturing authentic moments and telling powerful stories that challenge narratives and inspire meaningful change",

  /** Avatar image path (place your avatar in /public/avatar.jpg) */
  avatar: "/profile2.jpg",

  /** Initials used as avatar fallback */
  initials: "KB",

  /** Site metadata for SEO */
  metadata: {
    title: {
      template: "%s - Power to the Photo",
      default: "Power to the Photo",
    },
    description: "Power to the Photo Photography",
  },

  /** Social links shown in profile card and footer */
  socialLinks: [
    {
      title: "Instagram",
      href: "https://instagram.com/powertothephoto",
    },
    {
      title: "GitHub",
      href: "https://github.com/boatengfrankenstein",
    },
    {
      title: "Contact me",
      href: "mailto:powertothephoto@gmail.com",
      /** If true, this link gets the primary button style */
      primary: true,
    },
  ] as { title: ContactCardTitle; href: string; primary?: boolean }[],

  /** Footer attribution */
  footer: {
    designCredit: {
      name: "Kwaku Boateng",
      href: "",
    }, 
    // poweredBy: {
    //   name: "Kwaku",
    //   href: "https://github.com/boatengfrankenstein",
    // },
  },

  /**
   * Mapbox custom style URLs (optional).
   * If not set, Mapbox default styles will be used.
   * Create your own at https://studio.mapbox.com/
   */
  mapbox: {
    lightStyle: "mapbox://styles/ecarry/cldmhu6tr000001n33ujbxf7j",
    darkStyle: "mapbox://styles/ecarry/clp8hcmd300km01qx78rt0xaw",
  },

  /**
   * Image loader configuration.
   * Set to "cloudflare" to use the Cloudflare custom image loader,
   * or "default" to use Next.js built-in image optimization.
   */
  imageLoader: "cloudflare" as "cloudflare" | "default",

  /**
   * Gear / equipment shown on the About page.
   * Each item has a brand and model name.
   */
  gear: [
    { brand: "SONY", model: "Alpha 7RV" },
    { brand: "DJI", model: "Air 2S" },
    { brand: "SONY", model: "100mm F/2.8 G Master" },
    { brand: "Sigma", model: "35mm F/1.4 DG HSM" },
    { brand: "Viltrox", model: "AF 50mm F/1.4 FE" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
