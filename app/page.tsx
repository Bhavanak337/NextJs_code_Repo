import Header from "../Header";
import HeroSection from "../HeroSection";
import MenuGrid from "../MenuGrid";
import StorySection from "../StorySection";
import ReservationForm from "../ReservationForm";
import Footer from "../Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MenuGrid />
        <StorySection />
        <ReservationForm />
      </main>
      <Footer />
    </>
  );
}
