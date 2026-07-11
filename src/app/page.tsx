import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Perks from "@/components/Perks";
import WhoCanApply from "@/components/WhoCanApply";
import Timeline from "@/components/Timeline";
import ApplicationForm from "@/components/ApplicationForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Perks />
      <WhoCanApply />
      <Timeline />
      <ApplicationForm />
      <FAQ />
      <Footer />
    </>
  );
}
