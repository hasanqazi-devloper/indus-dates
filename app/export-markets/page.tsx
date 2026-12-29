import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import ExportMarketsClient from "./export-markets";

export const metadata: Metadata = buildPageMetadata("export-markets");

export default function ExportMarketsPage() {
  return <ExportMarketsClient />;
}