import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Proud from "@/components/Proud";
import Community from "@/components/Community";
import Repairs from "@/components/Repairs";
import Support from "@/components/Support";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Proud />
        <Community />
        <Repairs />
        <Support />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
