import { motion } from "framer-motion";

const Accreditations = () => {
    return (
        <section className="py-20 bg-primary">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Recognized Excellence
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-12">
                        Our Accreditations & Affiliations
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            "CBSE Affiliated",
                            "NAEYC Standards",
                            "ISO 9001:2015",
                            "Green Campus Certified",
                        ].map((accreditation, index) => (
                            <motion.div
                                key={accreditation}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl p-8 flex items-center justify-center"
                            >
                                <p className="font-heading font-bold text-primary-foreground text-center">
                                    {accreditation}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Accreditations;
