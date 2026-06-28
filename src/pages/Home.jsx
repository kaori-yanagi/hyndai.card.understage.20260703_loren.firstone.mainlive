import Header from "../components/Header";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import About from "../components/About";
import Schedule from "../components/Schedule";
import Ticket from "../components/Ticket";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Header />
    <section id="hero">
    <Hero />
   </section>

    <section id="about">
    <About />
  </section>

   <section id="gallery">
    <Gallery />
  </section>

 <section id="schedule">
    <Schedule />
  </section>
  
<section id="ticket">
    <Ticket />
  </section>
    
   <Footer />
    </>
  );
}

export default Home;