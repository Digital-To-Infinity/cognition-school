import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import principalImage from "@/assets/principal.jpg";
import director1Image from "@/assets/director-1.jpg";
import director2Image from "@/assets/director-2.jpg";

const leadership = [
    {
        name: "Dr. Priya Sharma",
        role: "Founder & Principal",
        image: principalImage,
        qualifications: [
            "Ph.D. in Early Childhood Education, SNDT University",
            "M.A. in Child Psychology, Tata Institute",
            "Montessori Certification, AMI London",
        ],
        bio: "With over 20 years of experience in early childhood education, Dr. Sharma founded Cognition School with a vision to transform preschool education in India.",
    },
    {
        name: "Mr. Rajesh Mehta",
        role: "Director of Operations",
        image: director1Image,
        qualifications: [
            "MBA in Education Management, IIM Ahmedabad",
            "B.Ed., Mumbai University",
            "Six Sigma Certified Professional",
        ],
        bio: "Rajesh brings 15 years of operational excellence to ensure our academy runs with precision while maintaining the warmth of a nurturing environment.",
    },
    {
        name: "Mrs. Anita Desai",
        role: "Academic Director",
        image: director2Image,
        qualifications: [
            "M.Ed. in Curriculum Development, Delhi University",
            "Cambridge International Diploma in Teaching",
            "Reggio Emilia Approach Certified",
        ],
        bio: "Anita leads our curriculum development, ensuring our programs reflect the latest research in early childhood pedagogy.",
    },
];

const LeadershipTeam = () => {
    return (
        <section className="py-16 bg-sand-warm">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Meet Our Team
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                        Executive Leadership
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Our leaders bring together diverse expertise to create an exceptional
                        early learning experience.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {leadership.map((leader, index) => (
                        <motion.div
                            key={leader.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-card-elevated overflow-hidden program-card"
                        >
                            <div className="aspect-[4/5] relative overflow-hidden">
                                <img
                                    src={leader.image}
                                    alt={leader.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h3 className="font-heading text-xl font-bold text-primary-foreground">
                                        {leader.name}
                                    </h3>
                                    <p className="text-secondary font-medium">{leader.role}</p>
                                </div>
                            </div>

                            <div className="p-6">
                                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                                    {leader.bio}
                                </p>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 mb-3">
                                        <GraduationCap className="w-5 h-5 text-[#FFC20E]" />
                                        <span className="text-sm font-semibold text-foreground">Qualifications</span>
                                    </div>
                                    {leader.qualifications.map((qual, i) => (
                                        <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <Award className="w-4 h-4 text-[#008B45] shrink-0 mt-0.5" />
                                            {qual}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LeadershipTeam;
