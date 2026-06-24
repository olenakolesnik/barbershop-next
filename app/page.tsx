import About from "@/components/About/About";
import Advantages from "@/components/Advantages/Advantages";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import Gallery from "@/components/Gallery/Gallery";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Masters from "@/components/Masters/Masters";
import Services from "@/components/Services/Services";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Advantages />
        <Gallery />
        <Services />
        <Masters />
        <Contact />
      </main>
      <Footer />
    </>
  )
}