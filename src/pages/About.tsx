import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Shield, Heart, Lightbulb, Users, Target } from "lucide-react";
import aboutHeroImage from "@/assets/about-hero.jpg";

const philosophyPillars = [
  {
    icon: Heart,
    title: "Emotional Intelligence",
    description: "We nurture self-awareness, empathy, and social skills that form the foundation of lifelong success.",
  },
  {
    icon: Lightbulb,
    title: "Inquiry-Based Learning",
    description: "Children are natural scientists. We encourage questioning, exploring, and discovering answers together.",
  },
  {
    icon: Users,
    title: "Collaborative Growth",
    description: "Through group activities, children learn teamwork, communication, and respect for diverse perspectives.",
  },
  {
    icon: Target,
    title: "Personalized Pathways",
    description: "Every child learns differently. Our adaptive approach ensures each child reaches their potential.",
  },
];

const safetyStandards = [
  "24/7 CCTV surveillance with parent access portal",
  "Background-verified staff with police clearance certificates",
  "Biometric entry system with registered guardian verification",
  "Daily sanitization protocols exceeding ICMR guidelines",
  "Certified first-aid trained staff on every floor",
  "Fire safety compliance with regular evacuation drills",
  "Allergen-free kitchen with FSSAI-certified catering",
  "Anti-bullying policies with trained counselors",
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center pt-24">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60 z-10" />
            <img
              src={aboutHeroImage}
              alt="Modern preschool philosophy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container-custom relative z-20 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
                Our Story
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Building Tomorrow's Leaders, <span className="text-secondary">Today</span>
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                Founded in 2009, Little Explorers Academy has been at the forefront of 
                early childhood education, blending international best practices with 
                Indian cultural values.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                Our Philosophy
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                The Holistic Growth Model
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our pedagogy is rooted in the belief that every child is unique. We integrate 
                cognitive development with emotional wellness, physical health, and creative 
                expression to nurture well-rounded individuals.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {philosophyPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8 text-center program-card"
                >
                  <div className="w-16 h-16 rounded-2xl bg-sage/20 flex items-center justify-center mx-auto mb-6">
                    <pillar.icon className="w-8 h-8 text-sage-dark" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety Section */}
        <section className="section-padding bg-sand-warm">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                  Your Child's Safety
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Uncompromising Safety Standards
                </h2>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  We understand that entrusting your child to us is the greatest responsibility. 
                  Our multi-layered security protocols ensure complete peace of mind.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {safetyStandards.map((standard, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground leading-relaxed">{standard}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                <div className="glass-card-elevated p-8 space-y-6">
                  <div className="text-center pb-6 border-b border-border">
                    <p className="text-5xl font-heading font-bold text-primary mb-2">100%</p>
                    <p className="text-muted-foreground">Safety Compliance Rate</p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <p className="text-3xl font-heading font-bold text-accent">32</p>
                      <p className="text-sm text-muted-foreground">CCTV Cameras</p>
                    </div>
                    <div>
                      <p className="text-3xl font-heading font-bold text-accent">15</p>
                      <p className="text-sm text-muted-foreground">First-Aid Trained Staff</p>
                    </div>
                    <div>
                      <p className="text-3xl font-heading font-bold text-accent">3x</p>
                      <p className="text-sm text-muted-foreground">Daily Sanitization</p>
                    </div>
                    <div>
                      <p className="text-3xl font-heading font-bold text-accent">0</p>
                      <p className="text-sm text-muted-foreground">Safety Incidents</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-primary">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-3xl p-10"
              >
                <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed">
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
                className="bg-secondary/20 border border-secondary/30 rounded-3xl p-10"
              >
                <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  To be recognized as the leading early childhood institution that transforms 
                  young minds into confident, compassionate, and capable future leaders 
                  who contribute positively to society.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
