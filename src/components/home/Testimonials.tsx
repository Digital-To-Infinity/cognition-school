import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Smita Kharsambale",
        content: "One of the best preschools I’ve come across. They maintain a perfect balance of fun and discipline and I have personally seen a beautiful improvement in my child. Every occasion is celebrated with so much joy and the Annual Day and Sports Day are always grand and memorable. I love how we get daily updates on the WhatsApp group and the way each child is monitored personally. My child genuinely loves going to school and that says everything. All the teaching and non-teaching staff member is truly awesome. Special thanks to Sonal ma’am for her exceptional support, care and love she shows to every child.",
        rating: 5,
    },
    {
        id: 2,
        name: "Neha J Choudhary",
        content: "As a parent, I had an excellent experience with Cognition School. It is undoubtedly the best choice for preschoolers.. The staff is exceptionally dedicated and caring. The teachers are highly efficient and ensure holistic development. Sonal Ma’am, the principal of the school is very cooperative and fosters a positive learning environment. Numerous engaging activities throughout the year provide great exposure for children. My child has thrived here, and I couldn’t be happier with the nurturing and stimulating environment. I highly recommend Cognition School to all parents looking for the best start for their toddlers!",
        rating: 5,
    },
    {
        id: 3,
        name: "Aniket Pandhare",
        content: "We visited this school for an enquiry and were extremely disappointed with the experience. Instead of discussing the academic environment, values, or student development, the principal made it clear that the only way to proceed was by first talking about the fee structure and getting “close” to committing financially. This approach felt completely transactional and went against the basic principles of education. A school should first and foremost be about the students, not the money. The lack of transparency and the focus on fees rather than educational quality or values was a major red flag. We left with serious concerns and absolutely do not recommend this school to anyone looking for a genuine, student-focused institution.",
        rating: 5,
    },
    {
        id: 4,
        name: "Neha Modi",
        content: "This is the best school in Kharghar. We looked for few schools around but when we spoke to Sonal ma’am, we were sure that this will be the best place for our daughter to study and learn. My daughter was very shy until she joined the school but by end of the year she was very confident and was doing all the activities. We are very happy with the way the teachers and Sonal ma’am take care of each and every child and guide all the parents.",
        rating: 5,
    },
    {
        id: 5,
        name: "Nilu Nilani",
        content: "Both my kids have been studying in this school since playgroup. The curriculum and way of teaching is really unique and easy to understand. There are many activities for the kids to showcase their talent and work on their communication skills like annual day, sports day and science exhibition. All and all a really nice place for the kids to strengthen their base. Thank you principal ma'am (Ms Sonal Choure) for supporting and encouraging the kids.",
        rating: 5,
    },
    {
        id: 6,
        name: "Deepti Birajdar",
        content: "This was the best decision that I made for my kid, getting him admitted to EuroKids. A special mention for Sonal mam, the principal, who is not only caring and considerate about her students but ensures parents are guided well in all aspects. We carry lot of sweet memories of the annual functions, sports days and all other days celebrations held there. Academically they are very keen on making the kids understand the concepts. Also my experience with teachers was very good. They are always ready to help and guide. Thanks for everything EuroKids.",
        rating: 5,
    },
];

const Testimonials = () => {

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on("select", onSelect);

        // Autoplay logic
        const intervalId = setInterval(() => {
            if (emblaApi.canScrollNext()) {
                emblaApi.scrollNext();
            } else {
                emblaApi.scrollTo(0);
            }
        }, 5000); // 5 seconds slide interval

        return () => {
            emblaApi.off("select", onSelect);
            clearInterval(intervalId);
        };
    }, [emblaApi, onSelect]);

    return (
        <section className="py-20 bg-secondary/30 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="inline-block text-sm font-semibold text-[#FFC20E] uppercase tracking-wider mb-4">
                        Parent Stories
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                        Loved by Parents, <br />
                        <span className="text-[#F7941E] leading-tight">Adored by Children</span>
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Don't just take our word for it. Hear from the families who have entrusted us with their children's early years.
                    </p>
                </motion.div>

                {/* Carousel */}
                <div className="relative max-w-7xl mx-auto px-4">
                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex -ml-6 pb-4">
                            {testimonials.map((testimonial) => (
                                <div className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-6" key={testimonial.id}>
                                    <div className="glass-card p-8 flex flex-col h-full relative group hover:-translate-y-1 transition-transform duration-300">
                                        <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                            <Quote size={40} className="text-primary" />
                                        </div>

                                        <div className="flex gap-1 mb-6">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                                            ))}
                                        </div>

                                        <p className="text-foreground/80 leading-relaxed mb-8 flex-grow italic relative z-10">
                                            "{testimonial.content}"
                                        </p>

                                        <div className="flex items-center gap-4 mt-auto">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFC20E] to-[#F7941E] flex items-center justify-center text-white font-bold text-lg shadow-soft group-hover:scale-110 transition-transform duration-300">
                                                {testimonial.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-heading font-bold text-foreground text-base flex items-center gap-1.5">
                                                    {testimonial.name}
                                                    <CheckCircle2 size={16} className="text-[#F7941E] fill-[#FFC20E]/10" />
                                                </h4>
                                                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                                    Verified Parent
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>



                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => emblaApi && emblaApi.scrollTo(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${selectedIndex === index
                                    ? "bg-[#FFC20E] w-8"
                                    : "bg-primary/20 w-2 hover:bg-primary/40"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
