import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AjwaClient from "./AjwaClient";

export const metadata: Metadata = buildPageMetadata("ajwa");

export default function AjwaPage() {
  return <AjwaClient />;
}