import { motion } from "framer-motion";
import { FileText, Calendar, UserCheck, CreditCard } from "lucide-react";

const steps = [
    {
        icon: FileText,
        title: "1. Submit Inquiry",
        description: "Fill out our online inquiry form or visit the campus to express your interest.",
    },
    {
        icon: Calendar,
        title: "2. Campus Tour",
        description: "Schedule a personalized tour to see our facilities and meet our educators.",
    },
    {
        icon: UserCheck,
        title: "3. Interaction",
        description: "An informal interaction with the child and parents to understand needs.",
    },
    {
        icon: CreditCard,
        title: "4. Enrollment",
        description: "Complete the admission formalities and payment to secure your seat.",
    },
];

const AdmissionProcess = () => {
    return (
        <section className="py-16 bg-background">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        How to Apply
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                        Simple Admission Process
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        We have designed a transparent and hassle-free admission process to help you get started.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative"
                        >
                            <div className="glass-card p-8 h-full relative z-10 border-t-4 border-t-transparent hover:border-t-[#FFC20E] transition-all duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 text-secondary-foreground">
                                    <step.icon className="w-7 h-7" />
                                </div>
                                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Connector Line (Desktop Only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border -translate-y-1/2 z-0" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AdmissionProcess;
