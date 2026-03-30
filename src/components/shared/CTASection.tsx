import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
    return (
        <section className="py-12 bg-primary relative overflow-hidden">
            {/* Minimalist Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[128px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[128px]" />
            </div>

            <div className="container-custom relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Trust Indicator - Simplified */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-center gap-4 mb-10"
                    >
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="w-12 h-12 rounded-full border-4 border-primary bg-secondary flex items-center justify-center overflow-hidden shadow-sm">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="Parent" className="w-full h-full" />
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
                            <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} className="w-3.5 h-3.5 text-accent fill-accent" />
                                ))}
                            </div>
                            <span className="text-white/90 text-sm font-medium border-l border-white/20 pl-2 ml-1">Trusted by 500+ Parents</span>
                        </div>
                    </motion.div>

                    <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                        Give Your Child the <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white">Perfect Start</span>
                    </h2>

                    <p className="text-primary-foreground/70 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl mx-auto font-light">
                        Join a community where curiosity is celebrated and potential is limitless.
                        <span className="md:block"> Admissions for the 2024-25 academic session are closing soon.</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                        <Button
                            asChild
                            size="lg"
                            className="bg-[#FFC20E] text-accent-foreground hover:bg-gold-light hover:scale-105 font-bold px-10 py-7 text-lg rounded-full shadow-[0_0_40px_-10px_rgba(250,189,23,0.5)] transition-all duration-300 w-full sm:w-auto"
                        >
                            <Link to="/contact">
                                Book a Campus Tour
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white font-medium px-10 py-7 text-lg rounded-full backdrop-blur-sm transition-all w-full sm:w-auto"
                        >
                            <Link to="/programs">
                                Explore Programs
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
