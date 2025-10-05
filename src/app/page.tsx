import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import InsightsPreview from "@/components/InsightsPreview";
import CareersPreview from "@/components/CareersPreview";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mission-Critical Technology Partner | Agency",
  description: "We architect and deliver enterprise-grade systems that power your business forward. Your trusted technology partner.",
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Services />
      <InsightsPreview />
      <CareersPreview />
    </>
  );
}
