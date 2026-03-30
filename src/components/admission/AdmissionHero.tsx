import { motion } from "framer-motion";
import admissionHeroImage from "@/assets/admission-hero.jpg"; 

const AdmissionHero = () => {
    return (
        <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/80" />
            </div>
            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Join Our Family
                    </span>
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                        Admissions <span className="text-[#F7941E]">Open</span>
                    </h1>
                    <p className="text-lg text-primary-foreground/80 leading-relaxed">
                        We welcome families who share our vision for a holistic, child-centric education.
                        Discover the simple steps to become part of the Cognition School community.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default AdmissionHero;
