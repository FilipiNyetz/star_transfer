import {
  Navbar,
  HeroSection,
  WaveSeparator,
  ServicesSection,
  ClientGallerySection,
  HowItWorksSection,
  FleetSection,
  DestinationsSection,
  DifferentialsSection,
  CountersSection,
  TestimonialsSection,
  CTASection,
  Footer,
  WhatsAppFloat,
} from "@/components/landing/Sections";
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations";

const Index = () => {
  useGSAPAnimations();

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ClientGallerySection />
      <HowItWorksSection />
      <FleetSection />
      <WaveSeparator />
      <DestinationsSection />
      <WaveSeparator flip />
      <DifferentialsSection />
      <CountersSection />
      <TestimonialsSection />
      <WaveSeparator />
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
