import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import ChoppedDicedDatesClient from "./ChoppedDicedDatesClient";

export const metadata: Metadata = buildPageMetadata("chopped-diced-dates");

export default function ChoppedDicedDatesPage() {
  return <ChoppedDicedDatesClient />;
}