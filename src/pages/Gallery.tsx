import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GalleryHero from "@/components/gallery/GalleryHero";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import EventsSpotlight from "@/components/gallery/EventsSpotlight";
import CTASection from "@/components/shared/CTASection";

const Gallery = () => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <GalleryHero />
                <EventsSpotlight />
                <PhotoGrid />
                <CTASection />
            </main>
            <Footer />
        </div>
    );
};

export default Gallery;
