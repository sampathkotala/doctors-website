import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import EducationTimeline from '../components/EducationTimeline';
import Experience from '../components/Experience';
import Services from '../components/Services';
import WhyChoose from '../components/WhyChoose';
import ClinicInfo from '../components/ClinicInfo';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import FloatingCallButton from '../components/FloatingCallButton';

export default function Home() {
  return (
    <div className="relative min-w-0 overflow-x-hidden">
      <Navbar />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <About />
        <EducationTimeline />
        <Experience />
        <Services />
        <WhyChoose />
        <ClinicInfo />
        <Testimonials />
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}
