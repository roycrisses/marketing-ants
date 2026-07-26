import Navbar from "@/components/nav/navbar";
import HeroSocial from "@/components/sections/hero-social";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Clients from "@/components/sections/clients";
import ClientFeedback from "@/components/ui/testimonial";
import PricingSection from "@/components/ui/pricing-section";
import { Contact2 } from "@/components/sections/contact";
import { FAQ } from "@/components/sections/faq";
import CTABand from "@/components/sections/cta-band";
import Footer from "@/components/footer/footer";

function SectionDivider() {
  return (
    <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-secondary-400/40 to-transparent" />
  );
}

export default function Home() {
  return (
    <main className="relative bg-gradient-to-b from-secondary-50/30 via-white to-white">
      <div className="pointer-events-none fixed inset-0 z-[60] bg-noise" />

      <Navbar />
      <HeroSocial />

      <SectionDivider />

      <About />

      <SectionDivider />

      <Services />

      <SectionDivider />

      <Clients />

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 40%, #38bdf8 0%, transparent 60%)",
            opacity: 0.07,
          }}
        />
        <ClientFeedback />
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, #38bdf8 0%, transparent 60%)",
            opacity: 0.06,
          }}
        />
        <PricingSection />
      </div>

      <SectionDivider />

      <div className="py-20">
        <FAQ />
      </div>

      <SectionDivider />

      <Contact2 />
      <CTABand />
      <Footer />
    </main>
  );
}
