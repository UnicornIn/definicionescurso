import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuoteDivider from './components/QuoteDivider';
import DelcySection from './components/DelcySection';
import Curriculum from './components/Curriculum';
import Audiencia from './components/Audiencia';
import Incluye from './components/Incluye';
import Precio from './components/Precio';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuoteDivider />
      <DelcySection />
      <Curriculum />
      <Audiencia />
      <Incluye />
      <Precio />
      <FAQ />
      <Footer />
    </>
  );
}
