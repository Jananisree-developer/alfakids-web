import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  const features = [
    {
      title: 'Safe Platform',
      description: "100% moderated content with AI and human review to keep your child's digital footprint safe.",
      icon: (
        <svg className="w-6 h-6 text-[#6D28D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      bgClass: 'bg-violet-50 border-violet-100 hover:border-violet-300'
    },
    {
      title: 'Creative Learning',
      description: 'Interactive DIYs, dances, music lessons, and science experiment challenges that inspire action.',
      icon: (
        <svg className="w-6 h-6 text-[#F43F5E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 .364l-.707 .707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      bgClass: 'bg-rose-50 border-rose-100 hover:border-rose-300'
    },
    {
      title: 'Skill Development',
      description: 'Weekly curated courses and challenges from global educators in tech, arts, and communications.',
      icon: (
        <svg className="w-6 h-6 text-[#FBBF24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.168.477-4 1.253" />
        </svg>
      ),
      bgClass: 'bg-amber-50 border-amber-100 hover:border-amber-300'
    },
    {
      title: 'Community Driven',
      description: "Enables kids to appreciate each other's talents with safe emojis, feedback, and mutual support.",
      icon: (
        <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      bgClass: 'bg-emerald-50 border-emerald-100 hover:border-emerald-300'
    }
  ];

  return (
    <section 
      id="about" 
      className="py-20 md:py-28 bg-white overflow-hidden scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT SIDE: Large Playful Illustration */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative flex justify-center"
        >
          {/* Main Container */}
          <div className="relative w-full max-w-[400px] aspect-[4/5] bg-gradient-to-tr from-[#6D28D9]/10 to-[#F43F5E]/10 rounded-[3rem] p-6 shadow-2xl border border-slate-100 flex flex-col justify-between overflow-hidden">
            {/* Visual Header representing a curated safe video feed */}
            <div className="flex items-center justify-between bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-md border border-slate-100/50">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Safe Feed Online</span>
              </div>
              <span className="text-xs text-[#6D28D9] font-black">Age: 6-14 🛡️</span>
            </div>

            {/* Simulated Kid Upload Card */}
            <div className="my-auto bg-white rounded-3xl p-4 shadow-xl border border-slate-50 relative group overflow-hidden">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 relative">
                <img 
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&auto=format&fit=crop&q=80" 
                  alt="Child Painting" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute bottom-3 left-3 bg-[#6D28D9] text-white text-[10px] font-black px-2 py-1 rounded-lg shadow">
                  Weekly winner 🎨
                </span>
              </div>
              <div className="mt-3.5 flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-black text-slate-800">Riya's Acrylic Art</h4>
                  <p className="text-[10px] text-slate-400 font-bold">Bandra, Mumbai</p>
                </div>
                <div className="flex items-center gap-1 bg-rose-50 px-2 py-1 rounded-xl">
                  <span className="text-xs">❤️</span>
                  <span className="text-[10px] font-black text-[#F43F5E]">124</span>
                </div>
              </div>
            </div>

            {/* Achievement Badge */}
            <div className="bg-slate-900 text-white p-3.5 rounded-2xl flex items-center gap-3 shadow-lg">
              <div className="text-2xl">🎖️</div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Educator Verified</p>
                <h5 className="text-xs font-black">Coached by 500+ Experts</h5>
              </div>
            </div>
          </div>

          {/* Background Floating Orbs */}
          <div className="absolute -top-6 -left-6 w-16 h-16 bg-amber-400/20 rounded-full blur-xl" />
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#F43F5E]/10 rounded-full blur-xl" />
        </motion.div>

        {/* RIGHT SIDE: Title, Heading, Description, Feature Cards */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Section Header */}
          <div className="space-y-3">
            <span className="text-xs md:text-sm font-black text-[#F43F5E] uppercase tracking-widest bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-100">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tight font-display">
              Empowering Young Minds Through{' '}
              <span className="text-[#6D28D9]">Learning</span> &{' '}
              <span className="text-[#F43F5E]">Creativity</span>
            </h2>
          </div>

          {/* Complete Description */}
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            We believe every child is born with unique talents waiting to be discovered. Alfa Kidz provides a secure, curated space for kids to showcase their brilliance, learn from industry experts, and play brain-boosting challenges. Guided by mentors, our platform ensures high-quality screen time that nurtures curiosity, builds confidence, and fosters peer collaboration in a positive digital playground.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {features.map((feat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col gap-3 group bg-white shadow-md shadow-slate-100/50 ${feat.bgClass}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md shadow-slate-200/50 group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 group-hover:text-[#6D28D9] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-1">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
