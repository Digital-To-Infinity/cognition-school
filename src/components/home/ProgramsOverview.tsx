import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Users, Palette, TreeDeciduous } from "lucide-react";
import { Button } from "@/components/ui/button";

const programs = [
  {
    title: "Play Group",
    age: "1.5 - 2.5 years",
    icon: TreeDeciduous,
    color: "bg-sage/20 text-sage-dark",
    milestones: [
      "Sensory exploration & discovery",
      "First social interactions",
      "Language foundation building",
      "Motor skill development",
    ],
  },
  {
    title: "Nursery",
    age: "2.5 - 3.5 years",
    icon: Palette,
    color: "bg-gold/20 text-gold",
    milestones: [
      "Creative expression through art",
      "Pre-literacy & numeracy concepts",
      "Emotional regulation skills",
      "Collaborative play experiences",
    ],
  },
  {
    title: "Junior KG",
    age: "3.5 - 4.5 years",
    icon: Users,
    color: "bg-secondary/30 text-sage-dark",
    milestones: [
      "Reading readiness & phonics",
      "Mathematical thinking",
      "Scientific inquiry mindset",
      "Leadership qualities emerge",
    ],
  },
  {
    title: "Senior KG",
    age: "4.5 - 5.5 years",
    icon: Brain,
    color: "bg-primary/10 text-primary",
    milestones: [
      "School readiness mastery",
      "Critical thinking skills",
      "Advanced communication",
      "Independence & confidence",
    ],
  },
];

const ProgramsOverview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-4">
            Age-Appropriate Learning
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Programs Designed for{" "}
            <span className="text-primary">Every Milestone</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our research-backed curriculum focuses on developmental milestones, 
            ensuring each child progresses at their optimal pace.
          </p>
        </motion.div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card program-card p-6 group"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl ${program.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                <program.icon className="w-7 h-7" />
              </div>

              {/* Title & Age */}
              <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                {program.title}
              </h3>
              <p className="text-sm text-accent font-medium mb-6">{program.age}</p>

              {/* Milestones */}
              <ul className="space-y-3 mb-6">
                {program.milestones.map((milestone) => (
                  <li key={milestone} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0 mt-2" />
                    {milestone}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <Link
                to="/programs"
                className="inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors group/link"
              >
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-navy-light font-semibold px-8"
          >
            <Link to="/programs">
              View Complete Curriculum
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsOverview;
