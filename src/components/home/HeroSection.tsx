import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-classroom.jpg";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden max-[769px]:mt-20 max-[426px]:mt-0">
      {/* Parallax Background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-primary/30 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black/0 via-black/10 to-black/40 z-10 mix-blend-multiply" />
        <img
          src={heroImage}
          alt="Modern preschool classroom with children learning"
          className="w-full h-full object-cover scale-105"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-30 container-custom py-20"
      >
        <div className="max-w-5xl">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-heading text-6xl max-[426px]:text-5xl max-[376px]:text-4xl max-[426px]:mt-20 font-bold text-white leading-[1.25] mb-4 drop-shadow-lg"
          >
            The Foundation School of{" "}
            <span className="text-[#FFC20E] bg-clip-text bg-gradient-to-r from-secondary to-white">Early Childhood Learning</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-xl sm:text-2xl max-[376px]:text-lg text-white/90 mb-12 max-w-7xl leading-relaxed font-light"
          >
            Cognition means the process by which knowledge and understanding is developed in the minds of children. 
            Cognitive development is the construction of thought processes, including remembering, problem-solving, 
            and decision-making, from childhood through adolescence to adulthood.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#FFC20E] text-accent-foreground hover:bg-gold-light font-semibold px-8 py-6 text-base btn-glow group"
            >
              <Link to="/contact">
                Book a Campus Tour
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 text-black hover:bg-white/10 hover:text-white font-medium px-8 py-6 text-base backdrop-blur-sm"
            >
              <Link to="/programs">
                <Play className="mr-2 w-5 h-5" />
                Explore Programs
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
