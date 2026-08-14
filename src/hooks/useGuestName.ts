/** @format */

"use client";

import { useSyncExternalStore } from "react";

const DEFAULT_GUEST = "Our Beloved Guest";

// The query string is fixed for the page's lifetime, so there is nothing to subscribe to.
function subscribe() {
  return () => {};
}

function getGuestSnapshot() {
  const guest = new URLSearchParams(window.location.search).get("to");
  return guest?.trim() ? guest.trim() : DEFAULT_GUEST;
}

export function useGuestName() {
  return useSyncExternalStore(subscribe, getGuestSnapshot, () => DEFAULT_GUEST);
}
