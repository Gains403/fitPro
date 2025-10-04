
import About from '@/components/about';
import CTA from '@/components/CTA';
import FAQ from '@/components/FAQ';
import Footer from '@/components/footer';
import Hero from '@/components/hero';
import Navbar from '@/components/navbar';
import Programs from '@/components/progammes-pricing';
import VideoSection from '@/components/videoSection';


export default function HomePage() {
  return (
      <>
      <Navbar />
      <Hero />
      <VideoSection />
      
      <Programs/>
      <About />
      <FAQ />
      <CTA />
      <Footer />
      </>

     
  );
}