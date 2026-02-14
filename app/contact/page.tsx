import Header from "@/components/Header";
import ContactHero from "@/components/ContactHero";
import BookingSection from "@/components/BookingSection";
import OfficeSection from "@/components/OfficeSection";
import SocialSection from "@/components/SocialSection";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main>
      <Header />
      <ContactHero />
      <BookingSection />
      <OfficeSection />
      <SocialSection />
      <Footer />
    </main>
  );
}
