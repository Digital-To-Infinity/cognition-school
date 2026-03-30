import { motion } from "framer-motion";

const MissionVisionSection = () => {
    return (
        <section className="py-20 bg-primary">
            <div className="container-custom">
                <div className="grid md:grid-cols-3 gap-8 max-[769px]:gap-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-3xl p-8 max-[769px]:p-6"
                    >
                        <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
                            Our Mission
                        </h3>
                        <p className="text-primary-foreground/80 leading-relaxed text-sm">
                            To provide an exceptional early learning experience that nurtures curiosity,
                            builds character, and prepares children for academic excellence while
                            celebrating their individuality and cultural heritage.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-secondary/10 border border-secondary/20 rounded-3xl p-8 max-[769px]:p-6"
                    >
                        <h3 className="font-heading text-2xl font-bold text-secondary mb-4">
                            Our Vision
                        </h3>
                        <p className="text-primary-foreground/80 leading-relaxed text-sm">
                            To be recognized as the leading Institution that transforms
                            young minds into confident, compassionate, and capable future leaders
                            who contribute positively to society.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-accent/10 border border-[#FFC20E] rounded-3xl p-8 max-[769px]:p-6"
                    >
                        <h3 className="font-heading text-2xl font-bold text-[#FFC20E] mb-4">
                            Core Values
                        </h3>
                        <p className="text-primary-foreground/80 leading-relaxed text-sm">
                            Integrity, empathy, and innovation are at the heart of everything we do.
                            We believe in fostering a safe, inclusive, and stimulating environment
                            where every child feels valued and inspired to learn.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MissionVisionSection;
