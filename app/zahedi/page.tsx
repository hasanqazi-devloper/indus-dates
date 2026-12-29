import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import ZahediClient from "./ZahediClient";

export const metadata: Metadata = buildPageMetadata("zahedi");

export default function ZahediPage() {
  return <ZahediClient />;
}