import Navbar from "@/components/florea/Navbar";
import HeroSection from "@/components/florea/HeroSection";
import CollectionsCarousel from "@/components/florea/CollectionsCarousel";
import AromaMoments from "@/components/florea/AromaMoments";
import MostLovedScents from "@/components/florea/MostLovedScents";
import ArtOfScent from "@/components/florea/ArtOfScent";
import CraftedWithIntention from "@/components/florea/CraftedWithIntention";
import HGSection from "@/components/florea/HGSection";
import Footer from "@/components/florea/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <CollectionsCarousel />
    <AromaMoments />
    <MostLovedScents />
    <ArtOfScent />
    <CraftedWithIntention />
    <HGSection />
    <Footer />
  </div>
);

export default Index;
