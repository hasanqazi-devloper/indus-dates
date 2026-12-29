import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import CenterCutDatesClient from "./CenterCutDatesClient";

export const metadata: Metadata = buildPageMetadata("center-cut-dates");

export default function CenterCutDatesPage() {
  return <CenterCutDatesClient />;
}