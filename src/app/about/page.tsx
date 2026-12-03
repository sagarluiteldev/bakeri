import AboutSection from "@/components/sections/AboutSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import CtaSection from "@/components/sections/CtaSection";

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
      <WhyChooseUsSection />
      <CtaSection />
    </div>
  );
}
