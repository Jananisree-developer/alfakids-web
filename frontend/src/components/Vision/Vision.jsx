import React from 'react';
import { motion } from 'motion/react';

export default function Vision() {
  const timelineData = [
    {
      title: 'Educational Content',
      description: 'Curated bite-sized lessons that make academic and life-skill subjects super interesting.',
      icon: '🧠',
      color: 'bg-violet-500',
      textColor: 'text-[#6D28D9]'
    },
    {
      title: 'Dance',
      description: 'Virtual tutorial modules for classical, modern, hip-hop, and freestyle dances.',
      icon: '💃',
      color: 'bg-rose-500',
      textColor: 'text-[#F43F5E]'
    },
    {
      title: 'Drama',
      description: 'Acting bootcamps, voice modulation exercises, and stage-confidence building modules.',
      icon: '🎭',
      color: 'bg-amber-500',
      textColor: 'text-[#FBBF24]'
    },
    {
      title: 'Sports',
      description: 'Fitness challenges, martial arts basics, yoga, and interactive active-play sports guides.',
      icon: '⚽',
      color: 'bg-emerald-500',
      textColor: 'text-emerald-500'
    },
    {
      title: 'Skill Development',
      description: 'Continuous assessment and certification in advanced skills for high-potential kids.',
      icon: '🚀',
      color: 'bg-blue-500',
      textColor: 'text-blue-500'
    }
  ];

  const reviewProcess = [
    {
      title: 'Age Appropriate',
      desc: 'Content strictly segregated into age brackets with targeted difficulty levels.',
      icon: (
        <svg className="w-5 h-5 text-[#6D28D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: 'Positive Messaging',
      desc: 'Zero toxicity filter. Only appreciation badges and kind comments allowed.',
      icon: (
        <svg className="w-5 h-5 text-[#F43F5E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: 'Inclusive Content',
      desc: 'Special focus on global diversity, custom needs learning, and accessible UI.',
      icon: (
        <svg className="w-5 h-5 text-[#FBBF24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2a2.5 2.5 0 002.5-2.5V10" />
        </svg>
      )
    },
    {
      title: 'Copyright Safe',
      desc: 'Strict scans to ensure child uploads are original and background music is copyright-cleared.',
      icon: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  const benefits = [
    {
      role: 'Parents',
      bullet: 'Get weekly screen-time reports, skill progress scorecards, and parental control switches.',
      icon: '🛡️',
      color: 'bg-violet-50 text-[#6D28D9] border-violet-100'
    },
    {
      role: 'Students',
      bullet: 'Earn XP, unlock avatar accessories, win real-world toys, and build a creative portfolio.',
      icon: '🎒',
      color: 'bg-rose-50 text-[#F43F5E] border-rose-100'
    },
    {
      role: 'Schools',
      bullet: 'Host internal talent shows, coordinate inter-school tech tournaments, and share resources.',
      icon: '🏫',
      color: 'bg-amber-50 text-[#FBBF24] border-amber-100'
    },
    {
      role: 'Community',
      bullet: 'A global directory of safe learning spaces, verified coaches, and collaborative initiatives.',
      icon: '🌍',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    }
  ];

  return (
    <section 
      id="vision" 
      className="py-20 md:py-28 bg-[#F8FAFC] overflow-hidden scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* SUBSECTION 1: VISION INTRO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs md:text-sm font-black text-[#6D28D9] uppercase tracking-widest bg-violet-50 px-3.5 py-1.5 rounded-full border border-violet-100">
              Our Vision
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight font-display">
              Empowering the Next Generation of Learners
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              Our vision is to transform passive mobile consumption into active, creative, and skill-based learning. We aim to reach every household, ensuring children consume positive, copyright-safe, and age-appropriate content while building futuristic skills.
            </p>
          </div>
        </div>

        {/* SUBSECTION 2: TIMELINE CARDS */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl md:text-2xl font-black text-slate-900 font-display">
              The Journey of Growth & Learning
            </h3>
            <p className="text-xs md:text-sm text-slate-400 font-semibold mt-1">
              Tracing our key pillars of high-fidelity module categories.
            </p>
          </div>

          {/* Timeline Row/Grid */}
          <div className="relative">
            {/* Horizontal connection line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-slate-200 -translate-y-1/2 -z-10" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {timelineData.map((node, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="bg-white rounded-3xl p-5 border border-slate-100 shadow-lg relative flex flex-col items-center text-center justify-between"
                >
                  <div className={`absolute top-4 left-4 text-[10px] font-black text-white ${node.color} px-2 py-0.5 rounded-full`}>
                    0{idx + 1}
                  </div>
                  <div className="pt-6 pb-4 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl shadow-inner mx-auto border border-slate-100">
                      {node.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className={`text-sm md:text-base font-black ${node.textColor}`}>
                        {node.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                        {node.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* SUBSECTION 3: REVIEW PROCESS */}
        <div className="bg-white rounded-[3rem] p-8 md:p-12 border border-slate-100 shadow-2xl relative overflow-hidden">
          {/* Subtle bg art */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/10 rounded-full blur-3xl -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-1.5 rounded-full text-xs font-bold">
                <span>🛡️</span> Security First
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight tracking-tight font-display">
                AlfaKidz Strict Review Process
              </h3>
              <p className="text-xs md:text-sm text-slate-500 font-semibold leading-relaxed">
                We maintain an ironclad standard of child safety. Every video, submission, comment, and avatar asset undergoes dual verification.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reviewProcess.map((step, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-start gap-4 hover:border-emerald-300 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900">{step.title}</h4>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SUBSECTION 4: PLATFORM BENEFITS (COMPARISON CARDS) */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl md:text-2xl font-black text-slate-900 font-display">
              Four-Way Platform Benefits
            </h3>
            <p className="text-xs md:text-sm text-slate-400 font-semibold mt-1">
              How Alfa Kidz benefits every participant in the ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className={`p-6 rounded-3xl border-2 flex flex-col justify-between h-48 bg-white shadow-lg transition-all duration-300 ${benefit.color}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black tracking-tight">{benefit.role}</span>
                    <span className="text-xl">{benefit.icon}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    {benefit.bullet}
                  </p>
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider opacity-85">
                  Verified Benefit &rarr;
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
