import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AseelDatesFaqClient from "./AseelDatesFaqClient";

export const metadata: Metadata = buildPageMetadata("aseel-dates-faq");

export default function AseelDatesFaqPage() {
  return <AseelDatesFaqClient />;
}