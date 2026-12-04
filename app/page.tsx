import Header from "../components/Header";
import Hero from "../components/Hero";
import MenuSection from "../components/MenuSection";
import AboutSection from "../components/AboutSection";
import TestimonialsSection from "../components/TestimonialsSection";
import PetFriendlySection from "../components/PetFriendlySection";
import VisitSection from "../components/VisitSection";
import Footer from "../components/Footer";
import PromotionsSection from "../components/PromotionsSection";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <MenuSection />
			<PromotionsSection />
      <AboutSection />
      <TestimonialsSection />
      <PetFriendlySection />
      <VisitSection />
      <Footer />
    </main>
  );
}