import { motion } from "framer-motion";
import { GraduationCap, Heart, Sparkles, Clock, Award, Users } from "lucide-react";
import whyUsImage from "@/assets/why-choose-us.jpg";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Educators",
    description: "Certified teachers with advanced degrees in early childhood education",
  },
  {
    icon: Heart,
    title: "Nurturing Environment",
    description: "Safe, warm spaces designed to foster emotional well-being",
  },
  {
    icon: Sparkles,
    title: "Inquiry-Based Learning",
    description: "Hands-on STEM and arts exploration ignites natural curiosity",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description: "Half-day and full-day options to suit your family's needs",
  },
  {
    icon: Award,
    title: "Award-Winning Curriculum",
    description: "Internationally recognized pedagogical approaches",
  },
  {
    icon: Users,
    title: "Parent Partnership",
    description: "Regular updates, workshops, and collaborative goal-setting",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-sand-warm">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={whyUsImage}
                alt="Teacher engaging with children in modern classroom"
                className="w-full h-[500px] max-[426px]:h-[400px] max-[321px]:h-[300px] object-cover"
              />
            </div>
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-[#E31E24] text-white p-6 max-[426px]:p-4 rounded-2xl shadow-elevated z-10"
            >
              <p className="text-4xl max-[426px]:text-3xl font-heading font-bold">100%</p>
              <p className="text-sm font-medium">Parent Satisfaction</p>
            </motion.div>
            {/* Decorative Element */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-sage/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Where Excellence Meets <span className="text-[#F7941E]">Compassion</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              We believe every child deserves an exceptional start. Our holistic approach
              combines world-class facilities with personalized attention.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-[#008B45]" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
