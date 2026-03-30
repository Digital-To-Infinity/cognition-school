import { motion } from "framer-motion";
import { Users, Target, ShieldCheck, UserCheck } from "lucide-react";

const advisoryBoard = [
    {
        name: "Dr. A.P. Singh",
        role: "Educational Strategist",
        expertise: "Curriculum Development",
        description: "Former Dean of Education with 30+ years refining early childhood pedagogies."
    },
    {
        name: "Mrs. Meera Kapoor",
        role: "Child Review Board",
        expertise: "Child Psychology",
        description: "Clinical Psychologist ensuring our practices support emotional well-being."
    },
    {
        name: "Mr. Rajesh Khanna",
        role: "Safety Consultant",
        expertise: "Campus Security",
        description: "Certified security expert auditing our safety protocols biannually."
    }
];

const AdvisoryBoard = () => {
    return (
        <section className="py-16 bg-background relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 -skew-x-12 transform origin-top-right z-0" />

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">

                    {/* Text Content */}
                    <div className="lg:col-span-5">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
                                <ShieldCheck className="w-4 h-4" />
                                Governance
                            </span>
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                                Guided by <br />
                                <span className="text-primary">Global Experts</span>
                            </h2>
                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                Our management goes beyond administration. We are supported by an independent Advisory Board comprising veterans in education, psychology, and safety.
                            </p>

                            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                                <h4 className="flex items-center gap-2 font-bold text-foreground mb-3">
                                    <Target className="w-5 h-5 text-primary" />
                                    Strategic Focus Areas
                                </h4>
                                <ul className="space-y-2">
                                    {["Continuous Curriculum Innovation", "Teacher Training & Development", "Holistic Child Wellness Audits"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>

                    {/* Cards Grid */}
                    <div className="lg:col-span-7">
                        <div className="grid sm:grid-cols-2 gap-6">
                            {advisoryBoard.map((member, index) => (
                                <motion.div
                                    key={member.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className={`p-6 bg-white rounded-2xl shadow-sm border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 group ${index === 2 ? "sm:col-span-2 sm:w-2/3 sm:mx-auto" : ""}`}
                                >
                                    <div className="w-12 h-12 rounded-xl bg-secondary/20 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <UserCheck className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-heading font-bold text-lg text-foreground mb-1">
                                        {member.name}
                                    </h4>
                                    <p className="text-xs uppercase tracking-wider font-semibold text-accent mb-3">
                                        {member.role}
                                    </p>
                                    <div className="h-px w-12 bg-border mb-3" />
                                    <p className="text-sm text-muted-foreground">
                                        <span className="font-medium text-foreground block mb-1">Expertise: {member.expertise}</span>
                                        {member.description}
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

export default AdvisoryBoard;
