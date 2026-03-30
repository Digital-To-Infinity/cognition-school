import { motion } from "framer-motion";
import { CheckCircle2, Award, Zap, HeartHandshake } from "lucide-react";

const standards = [
    {
        icon: Award,
        title: "Academic Fidelity",
        desc: "Our management ensures strict adherence to global early childhood standards, conducting monthly curriculum audits to maintain educational excellence.",
        stats: "100% Compliance"
    },
    {
        icon: Zap,
        title: "Faculty Excellence",
        desc: "We hire only the top 1% of applicants. Every teacher undergoes 60+ hours of mandatory professional development annually to stay ahead of pedagogical trends.",
        stats: "60+ Training Hours"
    },
    {
        icon: CheckCircle2,
        title: "Safety Protocols",
        desc: "A zero-tolerance policy on safety. We implement a 3-tier security system including biometric access, vetting, and real-time surveillance.",
        stats: "Tier-3 Security"
    },
    {
        icon: HeartHandshake,
        title: "Transparent Governance",
        desc: "We believe in open administration. Parents have direct access to feedback channels, ensuring their voice shapes our school's evolution.",
        stats: "Open Door Policy"
    }
];

const CognitionStandard = () => {
    return (
        <section className="py-20 bg-background relative overflow-hidden">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:w-1/2"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[#FFC20E] text-sm font-semibold mb-6">
                            <Award className="w-4 h-4" />
                            Operational Excellence
                        </div>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
                            The Cognition <span className="text-[#F7941E]">Standard</span>
                        </h2>
                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                            Great management isn't just about administration; it's about setting a benchmark. We hold ourselves to the highest standards of quality, integrity, and transparency to ensure your child receives nothing but the best.
                        </p>

                        <div className="p-6 bg-gradient-to-r from-[#FFC20E] to-transparent border-l-4 border-[#FFC20E] rounded-r-xl">
                            <p className="text-foreground italic font-medium">
                                "Our commitment to quality is non-negotiable. Every decision is measured against one metric: Does this improve the child's experience?"
                            </p>
                            <p className="text-sm text-primary font-semibold mt-3">- The Management Council</p>
                        </div>
                    </motion.div>

                    {/* Right Grid */}
                    <div className="lg:w-1/2 w-full">
                        <div className="grid sm:grid-cols-2 gap-5">
                            {standards.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-secondary/10 text-primary flex items-center justify-center group-hover:bg-[#FFC20E] group-hover:text-white transition-colors">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <span className="text-xs font-bold px-2 py-1 bg-accent/10 text-[#FFC20E] rounded-md border border-[#FFC20E]">
                                            {item.stats}
                                        </span>
                                    </div>

                                    <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {item.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CognitionStandard;
