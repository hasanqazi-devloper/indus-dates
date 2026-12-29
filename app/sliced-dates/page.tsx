import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import SlicedDatesClient from "./SlicedDatesClient";

export const metadata: Metadata = buildPageMetadata("sliced-dates");

export default function SlicedDatesPage() {
  return <SlicedDatesClient />;
}