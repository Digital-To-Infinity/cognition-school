import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Users, Palette, TreeDeciduous } from "lucide-react";

const programs = [
  {
    title: "Play Group",
    age: "1.5 - 2.5 years",
    icon: TreeDeciduous,
    color: "bg-sage/20 text-[#008B45]",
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
    color: "bg-sage/20 text-[#008B45]",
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
    color: "bg-sage/20 text-[#008B45]",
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
    color: "bg-sage/20 text-[#008B45]",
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
    <section className="bg-background py-20">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
            Age-Appropriate Learning
          </span>
          <h2 className="font-heading text-6xl max-[769px]:text-5xl max-[426px]:text-3xl max-[321px]:text-2xl font-bold text-foreground mb-6 max-[426px]:mb-4">
            Programs Designed for{" "} <br />
            <span className="text-[#F7941E] leading-tight">Every Milestone</span>
          </h2>
          <p className="text-muted-foreground text-lg max-[426px]:text-base max-[321px]:text-sm leading-relaxed">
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
              className="glass-card-elevated p-8 group relative overflow-hidden flex flex-col h-full"
            >
              {/* Decorative gradient blob */}
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors pointer-events-none`} />
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl ${program.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                <program.icon className="w-7 h-7" />
              </div>

              {/* Title & Age */}
              <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                {program.title}
              </h3>
              <p className="text-sm text-[#FFC20E] font-medium mb-6">{program.age}</p>

              {/* Milestones */}
              <ul className="space-y-3 mb-8 flex-grow">
                {program.milestones.map((milestone) => (
                  <li key={milestone} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#008B45] shrink-0 mt-2" />
                    {milestone}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <div className="mt-auto">
                <Link
                  to="/programs"
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-[#FFC20E] transition-colors group/link"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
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
          <Link to="/programs">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center justify-center overflow-hidden bg-[#E31E24] text-white font-bold max-[321px]:font-normal py-4 px-10 max-[321px]:px-6 max-[321px]:text-sm rounded-full shadow-lg transition-all duration-300 ease-out hover:shadow-2xl"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <span className="relative flex items-center gap-2">
                View Complete Curriculum
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
              </span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsOverview;
