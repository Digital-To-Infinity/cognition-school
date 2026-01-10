import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Heart, Activity, Sun, Moon, Utensils, BookOpen, Palette, Music } from "lucide-react";
import programsHeroImage from "@/assets/programs-hero.jpg";

const programs = [
  {
    id: "playgroup",
    title: "Play Group",
    age: "1.5 - 2.5 years",
    description: "The foundation of lifelong learning begins with sensory exploration and secure attachment.",
    cognitive: [
      "Sensory stimulation through textured play materials",
      "Color and shape recognition activities",
      "Simple cause-and-effect understanding",
      "Early vocabulary building (50-100 words)",
    ],
    socialEmotional: [
      "Secure attachment with consistent caregivers",
      "Parallel play with peers introduction",
      "Basic emotion identification",
      "Comfort with structured routines",
    ],
    physical: [
      "Gross motor development (walking, climbing)",
      "Fine motor skills (grasping, stacking)",
      "Hand-eye coordination activities",
      "Outdoor nature exploration",
    ],
  },
  {
    id: "nursery",
    title: "Nursery",
    age: "2.5 - 3.5 years",
    description: "Imagination flourishes as children develop language skills and creative expression.",
    cognitive: [
      "Pre-literacy skills through story time",
      "Number concepts (counting 1-10)",
      "Memory games and sequencing",
      "Vocabulary expansion (300-500 words)",
    ],
    socialEmotional: [
      "Cooperative play development",
      "Sharing and turn-taking skills",
      "Emotional regulation introduction",
      "Empathy through role-play",
    ],
    physical: [
      "Balance and coordination (hopping, jumping)",
      "Scissor skills and cutting practice",
      "Drawing and coloring proficiency",
      "Dance and movement activities",
    ],
  },
  {
    id: "juniorkG",
    title: "Junior KG",
    age: "3.5 - 4.5 years",
    description: "Critical thinking emerges as children engage with structured learning and STEM concepts.",
    cognitive: [
      "Phonemic awareness and letter recognition",
      "Mathematical concepts (patterns, sorting)",
      "Scientific inquiry and experiments",
      "Problem-solving through puzzles",
    ],
    socialEmotional: [
      "Conflict resolution skills",
      "Leadership and teamwork",
      "Self-confidence building",
      "Cultural awareness activities",
    ],
    physical: [
      "Advanced gross motor (skipping, ball skills)",
      "Pre-writing strokes and pencil grip",
      "Yoga and mindfulness introduction",
      "Sports and games participation",
    ],
  },
  {
    id: "seniorkG",
    title: "Senior KG",
    age: "4.5 - 5.5 years",
    description: "School readiness mastery with advanced academics and independent learning skills.",
    cognitive: [
      "Reading fluency (CVC words, sight words)",
      "Mathematical operations (addition concepts)",
      "Environmental science projects",
      "Critical thinking and reasoning",
    ],
    socialEmotional: [
      "Independence and self-management",
      "Advanced communication skills",
      "Goal-setting and achievement",
      "Presentation confidence",
    ],
    physical: [
      "Handwriting proficiency",
      "Complex sports and games",
      "Fine motor mastery",
      "Health and hygiene independence",
    ],
  },
];

const dailyRoutine = [
  { time: "8:00 AM", activity: "Arrival & Free Play", icon: Sun },
  { time: "8:30 AM", activity: "Circle Time & Yoga", icon: Heart },
  { time: "9:00 AM", activity: "Academic Learning Block", icon: BookOpen },
  { time: "10:00 AM", activity: "Snack & Outdoor Play", icon: Utensils },
  { time: "10:45 AM", activity: "Creative Arts & Music", icon: Palette },
  { time: "11:30 AM", activity: "STEM Activities", icon: Brain },
  { time: "12:15 PM", activity: "Lunch & Rest Time", icon: Moon },
  { time: "1:30 PM", activity: "Story Time & Songs", icon: Music },
  { time: "2:15 PM", activity: "Activity Stations", icon: Activity },
  { time: "3:00 PM", activity: "Reflection & Departure", icon: Sun },
];

const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState(programs[0].id);
  const currentProgram = programs.find(p => p.id === selectedProgram)!;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center pt-24">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60 z-10" />
            <img
              src={programsHeroImage}
              alt="Children learning in classroom"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container-custom relative z-20 py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
                Academic Programs
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Comprehensive Curriculum for <span className="text-secondary">Every Stage</span>
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                Our research-backed curriculum integrates global best practices with developmental 
                milestones to ensure holistic growth at every age.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Programs Detail Section */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Detailed Curriculum
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Select a program to explore the comprehensive learning objectives across 
                cognitive, social-emotional, and physical development domains.
              </p>
            </motion.div>

            {/* Program Selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {programs.map((program) => (
                <motion.button
                  key={program.id}
                  onClick={() => setSelectedProgram(program.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-6 rounded-2xl text-left transition-all ${
                    selectedProgram === program.id
                      ? "bg-primary text-primary-foreground shadow-elevated"
                      : "glass-card hover:shadow-soft"
                  }`}
                >
                  <h3 className="font-heading font-bold text-lg mb-1">{program.title}</h3>
                  <p className={`text-sm ${selectedProgram === program.id ? "text-primary-foreground/70" : "text-accent font-medium"}`}>
                    {program.age}
                  </p>
                </motion.button>
              ))}
            </div>

            {/* Program Details */}
            <motion.div
              key={currentProgram.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-card-elevated p-8 sm:p-10"
            >
              <div className="mb-10">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                  {currentProgram.title}
                </h3>
                <p className="text-muted-foreground">{currentProgram.description}</p>
              </div>

              <Tabs defaultValue="cognitive" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8 bg-muted/50">
                  <TabsTrigger value="cognitive" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    <Brain className="w-4 h-4 mr-2" />
                    Cognitive
                  </TabsTrigger>
                  <TabsTrigger value="social" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    <Heart className="w-4 h-4 mr-2" />
                    Social-Emotional
                  </TabsTrigger>
                  <TabsTrigger value="physical" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    <Activity className="w-4 h-4 mr-2" />
                    Physical
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="cognitive" className="mt-0">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {currentProgram.cognitive.map((skill, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-sage/10 rounded-xl">
                        <span className="w-6 h-6 rounded-full bg-sage-dark text-white flex items-center justify-center text-sm font-medium shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-foreground">{skill}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="social" className="mt-0">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {currentProgram.socialEmotional.map((skill, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-gold/10 rounded-xl">
                        <span className="w-6 h-6 rounded-full bg-gold text-accent-foreground flex items-center justify-center text-sm font-medium shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-foreground">{skill}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="physical" className="mt-0">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {currentProgram.physical.map((skill, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-foreground">{skill}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>

        {/* Daily Routine Section */}
        <section className="section-padding bg-sand-warm">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                A Day at Little Explorers
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Balanced Daily Routine
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every day is thoughtfully structured to balance learning, play, nutrition, and rest.
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden sm:block" />

              <div className="space-y-6">
                {dailyRoutine.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={`relative flex items-center gap-4 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                      <div className={`glass-card p-6 inline-block ${index % 2 === 0 ? "md:ml-auto" : ""}`}>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-sage/20 flex items-center justify-center shrink-0">
                            <item.icon className="w-5 h-5 text-sage-dark" />
                          </div>
                          <div className="text-left">
                            <p className="text-accent font-semibold text-sm">{item.time}</p>
                            <p className="text-foreground font-medium">{item.activity}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Center Dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 hidden sm:block" />

                    {/* Spacer for alignment */}
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Programs;
