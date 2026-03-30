import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ProgramsHero from "@/components/programs/ProgramsHero";
import CurriculumTabs from "@/components/programs/CurriculumTabs";
import DailyRoutine from "@/components/programs/DailyRoutine";
import CTASection from "@/components/shared/CTASection";

const Programs = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <ProgramsHero />
        <CurriculumTabs />
        <DailyRoutine />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Programs;
