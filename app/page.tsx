import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureMatrix from "@/components/FeatureMatrix";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import Screenshots from "@/components/Screenshots";
import SecurityPrivacy from "@/components/SecurityPrivacy";
import Footer from "@/components/Footer";
import SecurityZone from "@/components/SecurityZone";
import ScreenshotsRail from "@/components/Screenshots";

export default function HomePage() {
  return (
    <main className="bg-[#0B0F14] text-gray-200">
      <Header />
      <Hero />
      <FeatureMatrix />

      <WorkflowTimeline />
      <Screenshots />
      <SecurityZone />
      {/* <SecurityPrivacy /> */}
      <Footer />
    </main>
  );
}
