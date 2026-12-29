import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import DryDatesYellowChuharaClient from "./DryDatesYellowChuharaClient";

export const metadata: Metadata = buildPageMetadata("dry-dates-yellow-chuhara");

export default function DryDatesYellowChuharaPage() {
  return <DryDatesYellowChuharaClient />;
}