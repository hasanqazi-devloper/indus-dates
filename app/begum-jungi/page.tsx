import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import BegumJungiClient from "./BegumJungiClient";

export const metadata: Metadata = buildPageMetadata("begum-jungi");

export default function BegumJungiPage() {
  return <BegumJungiClient />;
}