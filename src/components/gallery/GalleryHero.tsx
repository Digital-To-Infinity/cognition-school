import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const GalleryHero = () => {
    return (
        <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1577896335477-02b704d271f2?q=80&w=2070&auto=format&fit=crop"
                    alt="Happy children learning"
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-background" />
            </div>

            <div className="container-custom relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-6 border border-[#FFC20E] px-4 py-1 rounded-full">
                        Our Campus Life
                    </span>
                    <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground mb-8 leading-tight">
                        Moments of <br /> <span className="text-[#F7941E]">Joy & Discovery</span>
                    </h1>
                    <p className="text-xl text-primary-foreground/70 leading-relaxed mb-12 max-w-2xl mx-auto">
                        Take a visual journey through our vibrant classrooms, exciting events, and daily activities where real learning comes alive.
                    </p>
                </motion.div>
            </div>

            {/* Curved bottom edge */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-background"></path>
                </svg>
            </div>
        </section>
    );
};

export default GalleryHero;
