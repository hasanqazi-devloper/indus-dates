import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import MazafatiClient from "./MazafatiClient";

export const metadata: Metadata = buildPageMetadata("mazafati");

export default function MazafatiPage() {
  return <MazafatiClient />;
}