import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import DatePasteClient from "./DatePasteClient";

export const metadata: Metadata = buildPageMetadata("date-paste");

export default function DatePastePage() {
  return <DatePasteClient />;
}