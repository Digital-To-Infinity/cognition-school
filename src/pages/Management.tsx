import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ManagementHero from "@/components/management/ManagementHero";
import FounderMessage from "@/components/management/FounderMessage";
import LeadershipTeam from "@/components/management/LeadershipTeam";
import Accreditations from "@/components/management/Accreditations";
import CognitionStandard from "@/components/management/CognitionStandard";

const Management = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <ManagementHero />
        <FounderMessage />
        <LeadershipTeam />
        <CognitionStandard />
        <Accreditations />
      </main>
      <Footer />
    </div>
  );
};

export default Management;
