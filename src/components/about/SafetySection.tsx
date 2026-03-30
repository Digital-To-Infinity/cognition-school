import { motion } from "framer-motion";
import { CheckCircle, Shield } from "lucide-react";

const safetyStandards = [
    "24/7 CCTV surveillance with parent access portal",
    "Background-verified staff with police clearance certificates",
    "Biometric entry system with registered guardian verification",
    "Daily sanitization protocols exceeding ICMR guidelines",
    "Certified first-aid trained staff on every floor",
    "Fire safety compliance with regular evacuation drills",
    "Allergen-free kitchen with FSSAI-certified catering",
    "Anti-bullying policies with trained counselors",
];

const SafetySection = () => {
    return (
        <section className="py-16 bg-sand-warm">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                            <Shield className="w-8 h-8 text-[#008B45]" />
                        </div>
                        <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                            Your Child's Safety
                        </span>
                        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6">
                            Uncompromising Safety Standards
                        </h2>
                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                            We understand that entrusting your child to us is the greatest responsibility.
                            Our multi-layered security protocols ensure complete peace of mind.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {safetyStandards.map((standard, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle className="w-5 h-5 text-[#008B45] shrink-0 mt-0.5" />
                                    <span className="text-sm text-foreground leading-relaxed">{standard}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="glass-card-elevated p-8 space-y-6">
                            <div className="text-center pb-6 border-b border-border">
                                <p className="text-5xl font-heading font-bold text-primary mb-2">100%</p>
                                <p className="text-muted-foreground">Safety Compliance Rate</p>
                            </div>
                            <div className="grid grid-cols-2 gap-6 text-center">
                                <div>
                                    <p className="text-3xl font-heading font-bold text-[#FFC20E]">32</p>
                                    <p className="text-sm text-muted-foreground">CCTV Cameras</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-heading font-bold text-[#FFC20E]">15</p>
                                    <p className="text-sm text-muted-foreground">First-Aid Trained Staff</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-heading font-bold text-[#FFC20E]">3x</p>
                                    <p className="text-sm text-muted-foreground">Daily Sanitization</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-heading font-bold text-[#FFC20E]">0</p>
                                    <p className="text-sm text-muted-foreground">Safety Incidents</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SafetySection;
