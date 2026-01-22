import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyApimate from "@/components/WhyApimate";
import HowItWorks from "@/components/HowItWorks";
import Screenshots from "@/components/Screenshots";
import SecurityPrivacy from "@/components/SecurityPrivacy";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <Header />
      <Hero />
      <WhyApimate />
      <HowItWorks />
      <Screenshots />
      <SecurityPrivacy />
      <Footer />
    </main>
  );
}
