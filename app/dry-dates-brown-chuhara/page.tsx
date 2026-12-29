import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import DryDatesBrownChuharaClient from "./DryDatesBrownChuharaClient";

export const metadata: Metadata = buildPageMetadata("dry-dates-brown-chuhara");

export default function DryDatesBrownChuharaPage() {
  return <DryDatesBrownChuharaClient />;
}