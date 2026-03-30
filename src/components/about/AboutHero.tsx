import { motion } from "framer-motion";
import aboutHeroImage from "@/assets/about-hero.jpg";

const AboutHero = () => {
    return (
        <section className="relative min-h-[60vh] flex items-center pt-24">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60 z-10" />
                <img
                    src={aboutHeroImage}
                    alt="Modern preschool philosophy"
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="container-custom relative z-20 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Our Story
                    </span>
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                        Building <span className="text-[#FFC20E]">Tomorrow's</span> Leaders, <span className="text-[#FFC20E]">Today</span>
                    </h1>
                    <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                        Founded in 2009, Cognition School has been at the forefront of
                        early childhood education, blending international best practices with
                        Indian cultural values.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutHero;
