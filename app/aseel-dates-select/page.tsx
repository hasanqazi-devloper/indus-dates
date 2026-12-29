import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AseelDatesSelectClient from "./AseelDatesSelectClient";

export const metadata: Metadata = buildPageMetadata("aseel-dates-select");

export default function AseelDatesSelectPage() {
  return <AseelDatesSelectClient />;
}