import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const events = [
    {
        id: 1,
        title: "Annual Day 2023",
        date: "December 15, 2023",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop",
        count: 45,
        description: "A spectacular evening of music, dance, and drama showcasing our students' talents."
    },
    {
        id: 2,
        title: "Sports Meet",
        date: "January 20, 2024",
        image: "https://images.unsplash.com/photo-1530099486328-e021101a9294?q=80&w=2070&auto=format&fit=crop",
        count: 32,
        description: "Celebrating teamwork, resilience, and physical fitness through exciting races."
    },
    {
        id: 3,
        title: "Science Fair",
        date: "February 10, 2024",
        image: "https://images.unsplash.com/photo-1564429289290-7c27178a9c8f?q=80&w=2070&auto=format&fit=crop",
        count: 28,
        description: "Little scientists exploring the wonders of the universe through hands-on experiments."
    }
];

const EventsSpotlight = () => {
    return (
        <section className="py-20 bg-background">
            <div className="container-custom">
                <div className="flex justify-between items-end mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
                            Recent Highlights
                        </span>
                        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                            Life at <span className="text-[#F7941E]">Cognition</span>
                        </h2>
                    </motion.div>

                    <Link to="/events" className="hidden md:flex items-center gap-2 text-[#F7941E] font-semibold hover:text-[#FFC20E] transition-colors">
                        View All Events <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-5">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-foreground shadow-sm">
                                    {event.count} Photos
                                </div>
                            </div>

                            <div className="flex items-center gap-3 text-muted-foreground text-sm mb-2">
                                <Calendar className="w-4 h-4 text-[#FFC20E]" />
                                <span>{event.date}</span>
                            </div>
                            <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                                {event.title}
                            </h3>
                            <p className="text-muted-foreground text-sm line-clamp-2">
                                {event.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventsSpotlight;
