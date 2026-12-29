import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import TurbatMixClient from "./TurbatMixClient";

export const metadata: Metadata = buildPageMetadata("turbat-mix");

export default function TurbatMixPage() {
  return <TurbatMixClient />;
}