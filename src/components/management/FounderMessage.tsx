import { motion } from "framer-motion";
import { Quote, Sparkles, Award, BookOpen } from "lucide-react";
import principalImage from "@/assets/principal.jpg";

const FounderMessage = () => {
    return (
        <section className="py-16 bg-gradient-to-b from-white to-secondary/30 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
            <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent/5 rounded-full blur-[80px]" />

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 relative"
                    >
                        <div className="relative z-10">
                            <img
                                src={principalImage}
                                alt="Dr. Priya Sharma - Founder"
                                className="w-full h-[500px] object-cover rounded-[2rem] shadow-2xl"
                            />

                            {/* Experience Badge */}
                            <div className="absolute bottom-8 -right-6 bg-white p-5 rounded-2xl shadow-xl max-w-[180px] border border-secondary hidden sm:block">
                                <p className="text-4xl font-heading font-bold text-[#FFC20E] mb-1">15+</p>
                                <p className="text-sm font-medium text-foreground leading-tight">Years of Excellence in Early Education</p>
                            </div>
                        </div>

                        {/* Decorative Frame */}
                        <div className="absolute top-6 -left-6 w-full h-full border-2 border-primary/10 rounded-[2rem] -z-0" />
                    </motion.div>

                    {/* Content Side */}
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFC20E/10] text-[#FFC20E] text-sm font-semibold mb-6">
                                <Sparkles className="w-4 h-4" />
                                Founder's Vision
                            </span>

                            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-8">
                                Nurturing Minds, <br />
                                <span className="text-[#F7941E]">Shaping Futures</span>
                            </h2>

                            <div className="relative mb-10">
                                <Quote className="absolute -top-4 -left-2 w-10 h-10 text-[#F7941E]/20 rotate-180" />
                                <p className="text-xl font-medium text-primary italic pl-8 border-l-4 border-[#F7941E]">
                                    "We believe that kindness is as important as knowledge, and creativity is as valuable as calculation. Our goal is to raise children who are not just smart, but compassionate."
                                </p>
                            </div>

                            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    When I founded Cognition School, I envisioned a sanctuary where education transcends textbooks. As a mother and educator, I understand the profound trust you place in us. This responsibility drives every decision we make—from our scientifically-designed curriculum to our rigorous safety protocols.
                                </p>
                                <p>
                                    In today's rapidly changing world, early childhood education helps build the foundation for lifelong adaptability. We focus on developing critical thinking, emotional intelligence, and resilience, ensuring your child is prepared not just for grade school, but for life.
                                </p>
                            </div>

                            <div className="mt-10 pt-8 border-t border-border flex flex-col sm:flex-row gap-8 items-start sm:items-center justify-between">
                                <div>
                                    <h4 className="font-heading text-xl font-bold text-foreground">Dr. Priya Sharma</h4>
                                    <p className="text-sm text-primary font-semibold mb-1">Founder & Principal</p>
                                    <p className="text-xs text-muted-foreground">Ph.D. in Child Psychology • M.Ed. Early Childhood</p>
                                </div>

                                <div className="flex gap-4">
                                    <div className="text-center px-4 py-2 bg-secondary/20 rounded-lg">
                                        <Award className="w-6 h-6 text-[#F7941E] mx-auto mb-1" />
                                        <span className="text-xs font-semibold">Gold Medalist</span>
                                    </div>
                                    <div className="text-center px-4 py-2 bg-secondary/20 rounded-lg">
                                        <BookOpen className="w-6 h-6 text-[#F7941E] mx-auto mb-1" />
                                        <span className="text-xs font-semibold">Author</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FounderMessage;
