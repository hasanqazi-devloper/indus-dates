import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AseelDatesIndustrialClient from "./AseelDatesIndustrialClient";

export const metadata: Metadata = buildPageMetadata("aseel-dates-industrial");

export default function AseelDatesIndustrialPage() {
  return <AseelDatesIndustrialClient />;
}