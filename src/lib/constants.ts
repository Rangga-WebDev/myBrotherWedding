/** @format */

export const SITE_CONFIG = {
  title: "The Wedding of Jehan & Partner",
  description: "Undangan pernikahan digital.",
} as const;

export const SECTION_IDS = {
  hero: "hero",
  couple: "couple",
  countdown: "countdown",
  event: "event",
  location: "location",
  gallery: "gallery",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

/** Query-string key used to personalize the invitation, e.g. ?to=Guest%20Name */
export const GUEST_QUERY_KEY = "to";

export const DEFAULT_GUEST_NAME = "Tamu Undangan";
