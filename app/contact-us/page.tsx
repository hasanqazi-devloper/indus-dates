import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import ContactUsClient from "./contact-us";

export const metadata: Metadata = buildPageMetadata("contact-us");

export default function ContactUsPage() {
  return <ContactUsClient />;
}