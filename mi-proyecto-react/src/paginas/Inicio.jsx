import FeaturedParking from "../componentes/FeaturedParking";
import Footer from "../componentes/Footer";
import Header from "../componentes/Header";
import Hero from "../componentes/Hero";
import HowItWorks from "../componentes/HowItWorks";
import OwnerCta from "../componentes/OwnerCta";
import Testimonials from "../componentes/Testimonials";
import WhyChooseUs from "../componentes/WhyChooseUs";


function Inicio() {
  return (
    <main id="inicio">
      <Hero/>
      <Header/>
      <WhyChooseUs/>
      <HowItWorks/>
      <FeaturedParking/>
      <Testimonials/>
      <OwnerCta/>
      <Footer/>
    </main>
    
  )
}

export default Inicio;