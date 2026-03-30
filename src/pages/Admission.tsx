import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import AdmissionHero from "@/components/admission/AdmissionHero";
import AdmissionProcess from "@/components/admission/AdmissionProcess";
import Requirements from "@/components/admission/Requirements";
import AdmissionFAQ from "@/components/admission/AdmissionFAQ";
import CTASection from "@/components/shared/CTASection";

const Admission = () => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <AdmissionHero />
                <AdmissionProcess />
                <Requirements />
                <AdmissionFAQ />
                <CTASection />
            </main>
            <Footer />
        </div>
    );
};

export default Admission;
