import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import DateSyrupClient from "./DateSyrupClient";

export const metadata: Metadata = buildPageMetadata("date-syrup");

export default function DateSyrupPage() {
  return <DateSyrupClient />;
}