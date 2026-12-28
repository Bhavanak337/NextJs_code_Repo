import Header from "../components/Header";
import Hero from "../components/Hero";
import MenuGrid from "../components/MenuGrid";
import StorySection from "../components/StorySection";
import ReservationSection from "../components/ReservationSection";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuGrid />
        <StorySection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}
