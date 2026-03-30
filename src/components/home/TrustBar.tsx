import { motion } from "framer-motion";
import { Shield, Camera, Leaf, HeartPulse } from "lucide-react";

const trustItems = [
  {
    icon: Camera,
    title: "CCTV Monitored",
    description: "24/7 surveillance for complete peace of mind",
  },
  {
    icon: Shield,
    title: "Certified Staff",
    description: "Background-verified, trained educators",
  },
  {
    icon: Leaf,
    title: "Organic Meals",
    description: "Nutritionist-approved healthy menus",
  },
  {
    icon: HeartPulse,
    title: "Emergency Ready",
    description: "First-aid trained staff & protocols",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const TrustBar = () => {
  return (
    <section className="relative -mt-20 max-[769px]:-mt-14 max-[426px]:-mt-14 z-30">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="glass-card-elevated p-6 max-[376px]:p-2 max-[321px]:p-0 sm:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-[376px]:gap-2">
            {trustItems.map((item, index) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-sage/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-sage/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-[#008B45]" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[#008B45] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;
