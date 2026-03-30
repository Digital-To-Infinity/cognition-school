import { motion } from "framer-motion";

const ManagementHero = () => {
    return (
        <section className="relative pt-32 pb-20 bg-primary">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Leadership Team
                    </span>
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                        Guided by <span className="text-[#F7941E]">Experience & Vision</span>
                    </h1>
                    <p className="text-lg text-primary-foreground/80 leading-relaxed">
                        Our leadership team brings together decades of expertise in education,
                        child psychology, and operational excellence.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ManagementHero;
