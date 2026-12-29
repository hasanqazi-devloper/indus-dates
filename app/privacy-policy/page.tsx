import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import PrivacyPolicyClient from "./privacy-policy";

export const metadata: Metadata = buildPageMetadata("privacy-policy");

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}