

import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import FreshTableDatesClient from "./FreshTableDatesClient";

export const metadata: Metadata = buildPageMetadata("fresh-table-dates");

export default function FreshTableDatesPage() {
  return <FreshTableDatesClient />;
}