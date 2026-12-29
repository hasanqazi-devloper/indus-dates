import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AmberClient from "./AmberClient";

export const metadata: Metadata = buildPageMetadata("amber");

export default function AmberPage() {
  return <AmberClient />;
}