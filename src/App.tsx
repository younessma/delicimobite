/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider } from './context/AppContext';
import { AboutSection } from './components/AboutSection';
import { AppDownloadSection } from './components/AppDownloadSection';
import { ContactSection } from './components/ContactSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FoodMenuSection } from './components/FoodMenuSection';
import { Footer } from './components/Footer';
import { HeroBanner } from './components/HeroBanner';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MobileAppPreviewSection } from './components/MobileAppPreviewSection';
import { Navbar } from './components/Navbar';
import { Overlays } from './components/Overlays';
import { PromotionalBanners } from './components/PromotionalBanners';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#242424]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <HeroBanner />
          <FeaturesSection />
          <PromotionalBanners />
          <HowItWorksSection />
          <MobileAppPreviewSection />
          <FoodMenuSection />
          <AboutSection />
          <AppDownloadSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
        <WhatsAppWidget />
        <Overlays />
      </div>
    </AppProvider>
  );
}
