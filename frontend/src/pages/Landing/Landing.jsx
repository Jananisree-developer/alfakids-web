import React from 'react';
import { motion } from 'motion/react';
import SEO from '../../components/SEO/SEO';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/sections/Hero/Hero';
import About from '../../components/sections/About/About';
import WhyChoose from '../../components/WhyChoose/WhyChoose';
import Services from '../../components/sections/Services/Services';
import Vision from '../../components/Vision/Vision';
import Capability from '../../components/Capability/Capability';
import Contact from '../../components/sections/Contact/Contact';
import Footer from '../../components/layout/Footer/Footer';

export default function LandingPage({
  onLogin,
  onAuthIntro
}) {
  
  const handleExplore = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMore = (title) => {
    // Smoothly scroll down to contact section to ask more
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-violet-200 select-none w-full overflow-x-hidden">
      <SEO 
        title="AlfaKidz | Safe Social Learning Platform for Kids"
        description="AlfaKidz is India's safe and engaging gamified social learning platform where kids can learn, create, participate in challenges, and develop future-ready skills."
        keywords="kids learning platform, kids social media, gamified learning, online education, creativity platform, safe kids community"
        schemaType="Organization"
      />
      
      {/* Sticky Glassmorphism Header Bar */}
    <Navbar
  onLoginClick={onLogin}
  onJoinClick={onAuthIntro}
/>

      {/* Main Sections with framer motion inView triggers */}
      <main className="w-full">
        
        {/* HERO SECTION */}
      <Hero
  onJoinClick={onAuthIntro}
  onExploreClick={handleExplore}
/>

        {/* ABOUT SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUpVariant}
        >
          <About />
        </motion.div>

        {/* WHY CHOOSE ALFA KIDZ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUpVariant}
        >
          <WhyChoose onLearnMoreClick={handleLearnMore} />
        </motion.div>

        {/* SERVICES SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUpVariant}
        >
          <Services />
        </motion.div>

        {/* VISION SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUpVariant}
        >
          <Vision />
        </motion.div>

        {/* PLATFORM CAPABILITY */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUpVariant}
        >
          <Capability />
        </motion.div>

        {/* CONTACT SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUpVariant}
        >
          <Contact />
        </motion.div>

      </main>

      {/* PREMIUM FOOTER */}
     <Footer
  onLoginClick={onLogin}
  onRegisterClick={onAuthIntro}
/>

    </div>
  );
}
