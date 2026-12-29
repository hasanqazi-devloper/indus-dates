

import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import RabiClient from "./RabiClient";

export const metadata: Metadata = buildPageMetadata("rabi");

export default function RabiPage() {
  return <RabiClient />;
}