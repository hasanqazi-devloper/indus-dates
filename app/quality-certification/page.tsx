import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import QualityCertificationClient from "./quality-certification";

export const metadata: Metadata = buildPageMetadata("quality-certification");

export default function QualityCertificationPage() {
  return <QualityCertificationClient />;
}