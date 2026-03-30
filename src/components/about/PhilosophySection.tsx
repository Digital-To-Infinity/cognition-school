import { motion } from "framer-motion";
import { Heart, Lightbulb, Users, Target } from "lucide-react";

const philosophyPillars = [
    {
        icon: Heart,
        title: "Emotional Intelligence",
        description: "We nurture self-awareness, empathy, and social skills that form the foundation of lifelong success.",
    },
    {
        icon: Lightbulb,
        title: "Inquiry-Based Learning",
        description: "Children are natural scientists. We encourage questioning, exploring, and discovering answers together.",
    },
    {
        icon: Users,
        title: "Collaborative Growth",
        description: "Through group activities, children learn teamwork, communication, and respect for diverse perspectives.",
    },
    {
        icon: Target,
        title: "Personalized Pathways",
        description: "Every child learns differently. Our adaptive approach ensures each child reaches their potential.",
    },
];

const PhilosophySection = () => {
    return (
        <section className="py-16 bg-background">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-24"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Our Philosophy
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                        The Holistic Growth Model
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Our pedagogy is rooted in the belief that every child is unique. We integrate
                        cognitive development with emotional wellness, physical health, and creative
                        expression to nurture well-rounded individuals.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {philosophyPillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-8 text-center program-card"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-sage/20 flex items-center justify-center mx-auto mb-6">
                                <pillar.icon className="w-8 h-8 text-[#008B45]" />
                            </div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                                {pillar.title}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PhilosophySection;
