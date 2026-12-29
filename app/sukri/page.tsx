import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import SukriClient from "./SukriClient";

export const metadata: Metadata = buildPageMetadata("sukri");

export default function SukriPage() {
  return <SukriClient />;
}