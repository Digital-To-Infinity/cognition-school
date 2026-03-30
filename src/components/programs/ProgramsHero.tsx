import { motion } from "framer-motion";
import programsHeroImage from "@/assets/programs-hero.jpg";

const ProgramsHero = () => {
    return (
        <section className="relative min-h-[50vh] flex items-center pt-24">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60 z-10" />
                <img
                    src={programsHeroImage}
                    alt="Children learning in classroom"
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="container-custom relative z-20 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Academic Programs
                    </span>
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                        Comprehensive Curriculum for <span className="text-[#FFC20E]">Every Stage</span>
                    </h1>
                    <p className="text-lg text-primary-foreground/80 leading-relaxed">
                        Our research-backed curriculum integrates global best practices with developmental
                        milestones to ensure holistic growth at every age.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ProgramsHero;
