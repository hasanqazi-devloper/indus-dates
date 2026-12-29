import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import DatePowderClient from "./DatePowderClient";

export const metadata: Metadata = buildPageMetadata("date-powder");

export default function DatePowderPage() {
  return <DatePowderClient />;
}