import { motion } from "framer-motion";
import { Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Requirements = () => {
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
                        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6">
                            Documents Required
                        </h2>
                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                            To ensure a smooth admission process, please keep the following documents ready
                            prior to your visit for enrollment.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                "Birth Certificate of the Child",
                                "Passport size photographs (Child & Parents)",
                                "Residence Proof (Aadhar Card / Passport)",
                                "Medical Fitness Certificate",
                                "Previous Report Card (if applicable)",
                                "Transfer Certificate (if applicable)"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-sage/20 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-[#008B45]" />
                                    </div>
                                    <span className="text-foreground">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Button className="bg-[#E31E24] text-primary-foreground hover:bg-[#E31E24]/90 gap-2 btn-glow animate-glow-pulse">
                            <Download className="w-4 h-4" />
                            Download Admission Form
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="glass-card-elevated p-8"
                    >
                        <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                            Age Criteria (as of June 1st)
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border">
                                <span className="font-semibold text-foreground">Play Group</span>
                                <span className="text-muted-foreground">1.5 - 2.5 Years</span>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border">
                                <span className="font-semibold text-foreground">Nursery</span>
                                <span className="text-muted-foreground">2.5 - 3.5 Years</span>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border">
                                <span className="font-semibold text-foreground">Junior KG</span>
                                <span className="text-muted-foreground">3.5 - 4.5 Years</span>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border">
                                <span className="font-semibold text-foreground">Senior KG</span>
                                <span className="text-muted-foreground">4.5 - 5.5 Years</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Requirements;
