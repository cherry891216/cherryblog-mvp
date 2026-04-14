/**
 * Home page — Cherry Shen Blog
 * Design: Kintsugi Gold — Wabi-Sabi meets Silicon Valley Manifesto
 * Sections: Hero → About → Product → Investor → Pricing → Contact → Footer
 */
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProductSection from '@/components/ProductSection';
import InvestorSection from '@/components/InvestorSection';
import PricingSection from '@/components/PricingSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import GuestbookSection from '@/components/GuestbookSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductSection />
      <InvestorSection />
      <PricingSection />
      <ContactSection />
      <GuestbookSection />
      <Footer />
    </div>
  );
}
