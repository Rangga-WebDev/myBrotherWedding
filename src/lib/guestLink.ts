/** @format */

export function createGuestLink(baseUrl: string, guestName: string) {
  const normalizedBaseUrl = baseUrl.trim();

  if (!normalizedBaseUrl) {
    return "";
  }

  try {
    const url = new URL(normalizedBaseUrl);

    /*
     * Pastikan link selalu menuju homepage,
     * bukan /guest-generator.
     */
    url.pathname = "/";
    url.search = "";
    url.hash = "";

    url.searchParams.set("to", guestName.trim());

    return url.toString();
  } catch {
    return "";
  }
}

export function normalizeWhatsAppNumber(phone?: string) {
  if (!phone) {
    return "";
  }

  return phone.replace(/\D/g, "");
}

export function createWhatsAppUrl(message: string, phone?: string) {
  const encodedMessage = encodeURIComponent(message);

  const normalizedPhone = normalizeWhatsAppNumber(phone);

  if (normalizedPhone) {
    return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
  }

  return `https://wa.me/?text=${encodedMessage}`;
}
