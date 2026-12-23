import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import MenuSection from "../components/MenuSection";
import StorySection from "../components/StorySection";
import ReservationForm from "../components/ReservationForm";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MenuSection />
        <StorySection />
        <ReservationForm />
      </main>
      <Footer />
    </>
  );
}
