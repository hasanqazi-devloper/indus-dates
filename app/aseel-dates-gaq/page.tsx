import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import AseelDatesGaqClient from "./AseelDatesGaqClient";

export const metadata: Metadata = buildPageMetadata("aseel-dates-gaq");

export default function AseelDatesGaqPage() {
  return <AseelDatesGaqClient />;
}