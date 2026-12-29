import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import MedjoolClient from "./MedjoolClient";

export const metadata: Metadata = buildPageMetadata("medjool");

export default function MedjoolPage() {
  return <MedjoolClient />;
}