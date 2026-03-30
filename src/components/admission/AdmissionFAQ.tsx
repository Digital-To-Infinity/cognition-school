import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
    {
        question: "Does the school provide transportation facilities?",
        answer: "Yes, we offer safe and GPS-tracked transportation services covering major routes in Kharghar. Each bus is accompanied by a female attendant to ensure child safety."
    },
    {
        question: "What is the student-to-teacher ratio?",
        answer: "We maintain a low student-teacher ratio of 10:1 for Play Group & Nursery and 15:1 for Kindergarten to ensure personalized attention and care for every child."
    },
    {
        question: "Are meals provided at the school?",
        answer: "Yes, we provide nutritious, freshly prepared vegetarian meals devised by a pediatric nutritionist. We accommodate allergies and specific dietary requirements upon request."
    },
    {
        question: "Is there a sibling discount available?",
        answer: "Yes, we offer a 10% fee concession on the tuition fee for the younger sibling if both children are enrolled with us simultaneously."
    },
    {
        question: "What safety measures are in place?",
        answer: "Our campus is monitored by 24/7 CCTV surveillance. We have strict pickup/drop-off protocols, background-verified staff, and child-safe infrastructure throughout the premises."
    },
    {
        question: "How do you communicate with parents?",
        answer: "We use a dedicated parent app for daily updates, photos, and announcements. Additionally, we hold quarterly parent-teacher meetings and provide weekly newsletters."
    }
];

const AdmissionFAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-background relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute right-0 top-0 w-1/3 h-full bg-secondary/5 skew-x-12 hidden lg:block" />

            <div className="container-custom relative z-10">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Header Side */}
                    <div className="lg:w-1/3">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="sticky top-32"
                        >
                            <div className="flex items-center gap-2 text-[#FFC20E] font-semibold mb-4">
                                <HelpCircle className="w-5 h-5" />
                                <span className="uppercase tracking-wider text-sm">Common Queries</span>
                            </div>
                            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
                                Have Questions? <br />
                                <span className="text-[#F7941E]">We have Answers.</span>
                            </h2>
                            <p className="text-muted-foreground text-lg mb-8">
                                Embarking on your child's educational journey is a big step. Here are answers to some of the most frequently asked questions by parents.
                            </p>

                            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                                <h4 className="font-bold text-foreground mb-2">Still need help?</h4>
                                <p className="text-sm text-muted-foreground mb-4">Our admissions team is here to assist you.</p>
                                <a href="tel:+917710081204" className="text-primary font-semibold hover:underline">
                                    Call us at +91 77100 81204
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* FAQ List Side */}
                    <div className="lg:w-2/3">
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="border border-border/60 rounded-xl overflow-hidden bg-white hover:border-primary/30 transition-colors"
                                >
                                    <button
                                        onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                    >
                                        <span className={`font-heading font-semibold text-lg transition-colors ${activeIndex === index ? "text-primary" : "text-foreground"}`}>
                                            {faq.question}
                                        </span>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${activeIndex === index ? "bg-primary text-white rotate-180" : "bg-secondary/20 text-foreground"}`}>
                                            {activeIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {activeIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <div className="px-6 pb-6 pt-0">
                                                    <p className="text-muted-foreground leading-relaxed border-t border-dashed border-border/50 pt-4">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdmissionFAQ;
