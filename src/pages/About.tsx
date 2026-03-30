import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import AboutHero from "@/components/about/AboutHero";
import PhilosophySection from "@/components/about/PhilosophySection";
import SafetySection from "@/components/about/SafetySection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import PreschoolImportance from "@/components/about/PreschoolImportance";
import CTASection from "@/components/shared/CTASection";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <AboutHero />
        <PreschoolImportance />
        <PhilosophySection />
        <MissionVisionSection />
        <SafetySection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
