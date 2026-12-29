import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import TermsClient from "./TermsClient";

export const metadata: Metadata = buildPageMetadata("terms");

export default function TermsPage() {
  return <TermsClient />;
}