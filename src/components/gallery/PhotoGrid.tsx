import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Zap, Palette, Users, Layout } from "lucide-react";

// Helper to generate placeholder images if real ones aren't available
const categories = [
    { id: "all", label: "All Moments", icon: Layout },
    { id: "classrooms", label: "Classrooms", icon: Users },
    { id: "events", label: "Events", icon: Zap },
    { id: "activities", label: "Activities", icon: Palette },
];

const photos = [
    { id: 1, category: "classrooms", src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop", caption: "Interactive Learning" },
    { id: 2, category: "activities", src: "https://images.unsplash.com/photo-1587654780291-39c940483731?q=80&w=2070&auto=format&fit=crop", caption: "Art & Craft Time" },
    { id: 3, category: "events", src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop", caption: "Annual Day" },
    { id: 4, category: "classrooms", src: "https://images.unsplash.com/photo-1564429289290-7c27178a9c8f?q=80&w=2070&auto=format&fit=crop", caption: "Montessori Lab" },
    { id: 5, category: "activities", src: "https://images.unsplash.com/photo-1596464716127-f9a865918522?q=80&w=2070&auto=format&fit=crop", caption: "Outdoor Play" },
    { id: 6, category: "events", src: "https://images.unsplash.com/photo-1530099486328-e021101a9294?q=80&w=2070&auto=format&fit=crop", caption: "Sports Day" },
    { id: 7, category: "activities", src: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2070&auto=format&fit=crop", caption: "Music Session" },
    { id: 8, category: "classrooms", src: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2072&auto=format&fit=crop", caption: "Reading Corner" },
    { id: 9, category: "events", src: "https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=2070&auto=format&fit=crop", caption: "Graduation Ceremony" },
];

const PhotoGrid = () => {
    const [activeTab, setActiveTab] = useState("all");
    const [selectedPhoto, setSelectedPhoto] = useState<typeof photos[0] | null>(null);

    const filteredPhotos = activeTab === "all"
        ? photos
        : photos.filter(p => p.category === activeTab);

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!selectedPhoto) return;
        const currentIndex = filteredPhotos.findIndex(p => p.id === selectedPhoto.id);
        const nextIndex = (currentIndex + 1) % filteredPhotos.length;
        setSelectedPhoto(filteredPhotos[nextIndex]);
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!selectedPhoto) return;
        const currentIndex = filteredPhotos.findIndex(p => p.id === selectedPhoto.id);
        const prevIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
        setSelectedPhoto(filteredPhotos[prevIndex]);
    };

    return (
        <section className="py-20 bg-background" id="gallery-grid">
            <div className="container-custom">

                {/* Custom Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === cat.id
                                    ? "bg-[#F7941E] text-white shadow-lg scale-105"
                                    : "bg-white text-muted-foreground border border-border hover:border-[#F7941E] hover:[#F7941E/10]"
                                }`}
                        >
                            <cat.icon className="w-4 h-4" />
                            {cat.label}
                        </button>
                    ))}
                </div>

                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredPhotos.map((photo, index) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                key={photo.id}
                                onClick={() => setSelectedPhoto(photo)}
                                className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all ${
                                    // Make every 4th and 5th photo span 2 columns/rows for visual interest if showing 'all'
                                    activeTab === 'all' && (index === 0 || index === 4) ? "lg:col-span-2" : ""
                                    }`}
                            >
                                <img
                                    src={photo.src}
                                    alt={photo.caption}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <p className="text-white font-heading font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        {photo.caption}
                                    </p>
                                    <p className="text-white/80 text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                        Click to Expand
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Lightbox Modal */}
                <AnimatePresence>
                    {selectedPhoto && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                            onClick={() => setSelectedPhoto(null)}
                        >
                            <button
                                className="absolute top-4 right-4 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
                                onClick={() => setSelectedPhoto(null)}
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <button
                                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-sm hidden sm:block"
                                onClick={handlePrev}
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>

                            <button
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-sm hidden sm:block"
                                onClick={handleNext}
                            >
                                <ChevronRight className="w-8 h-8" />
                            </button>

                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="max-w-5xl w-full max-h-[85vh] relative rounded-lg overflow-hidden"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <img
                                    src={selectedPhoto.src}
                                    alt={selectedPhoto.caption}
                                    className="w-full h-full object-contain max-h-[80vh] mx-auto"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-center">
                                    <h3 className="text-white font-heading text-xl font-bold">{selectedPhoto.caption}</h3>
                                    <p className="text-white/70 text-sm capitalize">{selectedPhoto.category}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default PhotoGrid;
