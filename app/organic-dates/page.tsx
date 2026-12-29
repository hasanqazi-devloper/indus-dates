import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import OrganicDatesClient from "./OrganicDatesClient";

export const metadata: Metadata = buildPageMetadata("organic-dates");

export default function OrganicDatesPage() {
  return <OrganicDatesClient />;
}