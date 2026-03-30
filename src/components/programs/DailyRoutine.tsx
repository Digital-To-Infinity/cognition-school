import { motion } from "framer-motion";
import { Sun, Heart, BookOpen, Utensils, Palette, Moon, Clock } from "lucide-react";

const scheduleItems = [
    {
        period: "Morning Arrival",
        time: "8:00 AM - 9:00 AM",
        activity: "Warm Welcome & Free Play",
        description: "Children arrive to a warm greeting, settling in with self-directed play at various interest stations.",
        icon: Sun,
        color: "text-amber-500",
        bg: "bg-amber-50",
        borderColor: "border-amber-200"
    },
    {
        period: "Circle Time",
        time: "9:00 AM - 9:30 AM",
        activity: "Morning Meeting & Mindfulness",
        description: "A community gathering to start the day with songs, calendar discussion, and simple yoga stretches.",
        icon: Heart,
        color: "text-rose-500",
        bg: "bg-rose-50",
        borderColor: "border-rose-200"
    },
    {
        period: "Focused Learning",
        time: "9:30 AM - 10:30 AM",
        activity: "Academic Block (Literacy/Numeracy)",
        description: "Teacher-led, play-based lessons focusing on phonics, numbers, and critical thinking skills.",
        icon: BookOpen,
        color: "text-blue-500",
        bg: "bg-blue-50",
        borderColor: "border-blue-200"
    },
    {
        period: "Outdoor Exploration",
        time: "10:30 AM - 11:15 AM",
        activity: "Snack & Active Play",
        description: "Healthy snacks followed by structured physical activities in our secure outdoor playground.",
        icon: Utensils,
        color: "text-green-500",
        bg: "bg-green-50",
        borderColor: "border-green-200"
    },
    {
        period: "Creative Expression",
        time: "11:15 AM - 12:15 PM",
        activity: "Art, Music & STEM",
        description: "Rotating activities including painting, musical instruments, and hands-on science experiments.",
        icon: Palette,
        color: "text-purple-500",
        bg: "bg-purple-50",
        borderColor: "border-purple-200"
    },
    {
        period: "Rest & Reset",
        time: "12:15 PM - 2:00 PM",
        activity: "Lunch & Nap Time",
        description: "Nutritious lunch followed by a quiet rest period to recharge growing bodies and minds.",
        icon: Moon,
        color: "text-indigo-500",
        bg: "bg-indigo-50",
        borderColor: "border-indigo-200"
    },
    {
        period: "Afternoon Enrichment",
        time: "2:00 PM - 3:00 PM",
        activity: "Storytelling & Departure",
        description: "Interactive story sessions and reflection on the day's learning before pickup.",
        icon: BookOpen,
        color: "text-orange-500",
        bg: "bg-orange-50",
        borderColor: "border-orange-200"
    }
];

const DailyRoutine = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-white to-secondary/20">
            <div className="container-custom">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

                    {/* Sticky Header Section */}
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-32">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[#FFC20E] text-sm font-semibold mb-6">
                                    <Clock className="w-4 h-4" />
                                    <span>Daily Schedule</span>
                                </div>
                                <h2 className="font-heading text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                                    Structured for <br /><span className="text-[#F7941E]">Success</span>
                                </h2>
                                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                    Our daily rhythm is carefully designed to provide a sense of security while offering varied opportunities for active learning, deep focus, and joyful play.
                                </p>

                                <div className="bg-white p-6 rounded-2xl shadow-lg border border-border/50">
                                    <h4 className="font-bold text-foreground mb-4">Why Structure Matters?</h4>
                                    <ul className="space-y-3">
                                        {[
                                            "Builds confidence and security",
                                            "Develops self-discipline",
                                            "Reduces anxiety in transitions",
                                            "Creates healthy habits"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#FFC20E]" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Timeline Section */}
                    <div className="lg:col-span-8">
                        <div className="relative pl-8 sm:pl-10 border-l-2 border-dashed border-primary/20 space-y-12">
                            {scheduleItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative group"
                                >
                                    {/* Timeline Dot */}
                                    <div className={`absolute -left-[45px] sm:-left-[53px] top-0 w-6 h-6 rounded-full border-4 border-white ${item.bg} ring-2 ring-primary/10 group-hover:scale-125 transition-transform duration-300`} />

                                    <div className={`relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl border ${item.borderColor} transition-all duration-300 group-hover:-translate-y-1`}>
                                        <div className="flex flex-col sm:flex-row gap-6 items-start">
                                            {/* Icon Box */}
                                            <div className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 shadow-inner`}>
                                                <item.icon className="w-7 h-7" />
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                                    <h3 className="font-heading text-xl font-bold text-foreground">
                                                        {item.activity}
                                                    </h3>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold bg-secondary/10 text-primary border border-primary/10`}>
                                                        {item.time}
                                                    </span>
                                                </div>
                                                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2 opacity-80">
                                                    {item.period}
                                                </p>
                                                <p className="text-foreground/70 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default DailyRoutine;
