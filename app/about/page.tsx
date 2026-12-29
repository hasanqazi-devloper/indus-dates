import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AboutClient from "./AboutClient";

export const metadata: Metadata = buildPageMetadata("about");

export default function AboutPage() {
  return <AboutClient />;
}