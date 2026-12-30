import type { Metadata } from "next";
import ScrollablePortfolio from "@/components/layout/ScrollablePortfolio";

export const metadata: Metadata = {
  title: "Bijay Thakur | AI Engineer — Portfolio V1",
  description: "Bijay Thakur's portfolio: AI projects, experience, education, skills, and contact details.",
};

export default function PortfolioPage() {
  return <ScrollablePortfolio />;
}
