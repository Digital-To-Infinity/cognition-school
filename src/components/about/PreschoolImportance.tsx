import { motion } from "framer-motion";
import { Brain, Puzzle, Lightbulb, Blocks } from "lucide-react";

const benefits = [
    {
        icon: Brain,
        title: "Cognitive Development",
        description: "Early stimulation builds neural pathways crucial for future learning, critical thinking, and problem-solving skills.",
        color: "text-blue-500",
        bg: "bg-blue-50"
    },
    {
        icon: Puzzle,
        title: "Social Socialization",
        description: "Children learn cooperation, empathy, and communication by interacting with peers in a structured environment.",
        color: "text-rose-500",
        bg: "bg-rose-50"
    },
    {
        icon: Lightbulb,
        title: "Emotional Growth",
        description: "Nurturing independence and self-confidence helps children manage emotions and adapt to new situations.",
        color: "text-amber-500",
        bg: "bg-amber-50"
    },
    {
        icon: Blocks,
        title: "Holistic Foundation",
        description: "A balanced mix of play and structured learning prepares children for the academic rigor of primary school.",
        color: "text-emerald-500",
        bg: "bg-emerald-50"
    }
];

const PreschoolImportance = () => {
    return (
        <section className="py-20 bg-background relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 -left-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

            <div className="container-custom relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                            <img
                                src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=2070&auto=format&fit=crop"
                                alt="Toddler playing with colorful building blocks"
                                className="w-full h-[700px] max-[426px]:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                            <div className="absolute bottom-8 left-8 right-8 text-white">
                                <p className="font-heading text-xl font-bold mb-2">Did You Know?</p>
                                <p className="text-white/90 text-sm leading-relaxed">
                                    90% of a child's brain development happens before age 5. The quality of early experiences shapes the architecture of the brain.
                                </p>
                            </div>
                        </div>

                        {/* Floating Stat Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="absolute -top-6 -right-6 lg:-right-10 bg-white p-6 max-[426px]:p-4 rounded-2xl shadow-xl max-w-[200px]"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-3 h-3 rounded-full bg-[#E31E24] animate-pulse" />
                                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Key Fact</span>
                            </div>
                            <p className="text-2xl font-bold text-primary mb-1">1 Million+</p>
                            <p className="text-xs text-muted-foreground font-medium">Neural connections formed every second</p>
                        </motion.div>
                    </motion.div>


                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFC20E/30] text-[#FFC20E] font-semibold text-sm mb-6 border border-accent/20">
                            Why Preschool Matters
                        </span>
                        <h2 className="font-heading text-5xl max-[426px]:text-3xl font-bold text-foreground mb-6 leading-tight">
                            Building the Foundation for <span className="text-[#F7941E] relative inline-block">
                                Lifelong Success
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#F7941E]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                                </svg>
                            </span>
                        </h2>
                        <p className="text-muted-foreground text-base mb-10 leading-relaxed">
                            Over 85% of a child’s cumulative brain development occurs prior to the age of 6. Children at this age are very self-oriented
                            and have an egocentric view of the world. They begin to use symbols to represent objects, begin to reason in their own way,
                            etc. All this happens in a process in which the brain stores, retains, and subsequently retrieves information. Here the
                            Preschool plays the crucial role in imparting appropriate care andstimulation to the brain in the early years in order to
                            ensure healthy brain development and growth.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-4 group"
                                >
                                    <div className={`w-12 h-12 rounded-2xl ${benefit.bg} ${benefit.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                        <benefit.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-bold text-foreground text-base mb-1.5">
                                            {benefit.title}
                                        </h4>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default PreschoolImportance;
