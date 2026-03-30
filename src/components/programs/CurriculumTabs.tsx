import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Heart, Activity } from "lucide-react";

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

const CurriculumTabs = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const programIdFromQuery = searchParams.get("program");

    // Validate if the programId from query exists in our programs list
    const initialProgram = programs.find(p => p.id === programIdFromQuery) ? programIdFromQuery : programs[0].id;

    const [selectedProgram, setSelectedProgram] = useState(initialProgram || programs[0].id);

    useEffect(() => {
        const queryId = searchParams.get("program");
        if (queryId && programs.find(p => p.id === queryId)) {
            setSelectedProgram(queryId);
            // Scroll to the curriculum section when a program is selected from outside
            const section = document.getElementById("curriculum-section");
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [searchParams]);

    const handleProgramChange = (id: string) => {
        setSelectedProgram(id);
        setSearchParams({ program: id });
    };

    const currentProgram = programs.find(p => p.id === selectedProgram)!;

    return (
        <section id="curriculum-section" className="py-16 bg-background">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F7941E] mb-4">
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
                            onClick={() => handleProgramChange(program.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-6 rounded-2xl text-left transition-all ${selectedProgram === program.id
                                ? "bg-[#F7941E] text-primary-foreground shadow-elevated"
                                : "glass-card"
                                }`}
                        >
                            <h3 className={`font-heading font-bold text-lg mb-1 ${selectedProgram === program.id ? "text-white" : ""}`}>{program.title}</h3>
                            <p className={`text-sm ${selectedProgram === program.id ? "text-primary-foreground/70 font-semibold" : "text-accent font-medium"}`}>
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
                            <TabsTrigger value="cognitive" className="data-[state=active]:bg-[#F7941E] data-[state=active]:text-primary-foreground">
                                <Brain className="w-4 h-4 mr-2" />
                                Cognitive
                            </TabsTrigger>
                            <TabsTrigger value="social" className="data-[state=active]:bg-[#F7941E] data-[state=active]:text-primary-foreground">
                                <Heart className="w-4 h-4 mr-2" />
                                Social-Emotional
                            </TabsTrigger>
                            <TabsTrigger value="physical" className="data-[state=active]:bg-[#F7941E] data-[state=active]:text-primary-foreground">
                                <Activity className="w-4 h-4 mr-2" />
                                Physical
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="cognitive" className="mt-0">
                            <div className="grid sm:grid-cols-2 gap-4">
                                {currentProgram.cognitive.map((skill, index) => (
                                    <div key={index} className="flex items-start gap-3 p-4 bg-sage/10 rounded-xl">
                                        <span className="w-6 h-6 rounded-full bg-[#F7941E] text-white flex items-center justify-center text-sm font-medium shrink-0">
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
                                        <span className="w-6 h-6 rounded-full bg-[#F7941E] text-white flex items-center justify-center text-sm font-medium shrink-0">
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
                                    <div key={index} className="flex items-start gap-3 p-4 rounded-xl">
                                        <span className="w-6 h-6 rounded-full bg-[#F7941E] text-white flex items-center justify-center text-sm font-medium shrink-0">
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
    );
};

export default CurriculumTabs;
