/** @format */

import type { Metadata } from "next";
import { headers } from "next/headers";

import GuestGenerator from "@/components/tools/GuestGenerator";

export const metadata: Metadata = {
  title: "Guest Distribution",
  description: "Wedding guest invitation link generator",

  robots: {
    index: false,
    follow: false,
  },
};

export default async function GuestGeneratorPage() {
  const requestHeaders = await headers();

  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";

  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");

  const baseUrl = `${protocol}://${host}`;

  return <GuestGenerator initialBaseUrl={baseUrl} />;
}
