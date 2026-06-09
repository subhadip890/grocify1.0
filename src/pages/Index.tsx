import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PromoBanner from "@/components/PromoBanner";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedStores from "@/components/FeaturedStores";
import PopularProducts from "@/components/PopularProducts";
import TopRestaurants from "@/components/TopRestaurants";
import HowItWorksSection from "@/components/HowItWorksSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PartnerSection from "@/components/PartnerSection";
import AppDownloadSection from "@/components/AppDownloadSection";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <PromoBanner />
        <CategoriesSection />
        <FeaturedStores />
        <PopularProducts />
        <TopRestaurants />
        <HowItWorksSection />
        <BenefitsSection />
        <TestimonialsSection />
        <PartnerSection />
        <AppDownloadSection />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Index;
