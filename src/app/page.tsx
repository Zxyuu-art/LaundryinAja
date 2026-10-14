import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import PriceCalculator from "@/components/PriceCalculator";
import PickupBookingSection from "@/components/PickupBookingSection";
import TrackingSection from "@/components/TrackingSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ServicesSection />
        <PriceCalculator />
        <PickupBookingSection />
        <TrackingSection />
        <WhyChooseUs />
        <Testimonials />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
