import React from 'react';
import { motion } from 'motion/react';

export default function Services() {
  const servicesData = [
    {
      title: 'Kids Talent Showcase',
      description: 'A platform for children to upload and share videos of their talents like dance, singing, painting, and public speaking.',
      gradient: 'from-[#6D28D9] to-[#7C3AED]',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#6D28D9]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      )
    },
    {
      title: 'Explore Technology',
      description: 'Interactive coding quests, game development workshops, and foundational robotics learning.',
      gradient: 'from-[#F43F5E] to-[#E11D48]',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#F43F5E]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <path d="M10 8l-2 2 2 2M14 8l2-2-2 2" strokeWidth="3" />
        </svg>
      )
    },
    {
      title: 'Meet Motivational Speakers',
      description: 'Access to webinars and interactive sessions with inspirational figures tailored for children.',
      gradient: 'from-[#FBBF24] to-[#F59E0B]',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#FBBF24]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      )
    },
    {
      title: 'Online Skill Development',
      description: 'Rich content library for critical thinking, creative writing, speed-maths, and spoken English.',
      gradient: 'from-emerald-500 to-teal-600',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    },
    {
      title: 'Online Community',
      description: 'A fully safe social media-style feed where kids share creative works, earn positive feedback, and collaborate.',
      gradient: 'from-blue-500 to-cyan-500',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      title: 'Interactive Learning Tools',
      description: 'AI-guided quizzes, gamified milestones, star systems, and customizable 3D avatars.',
      gradient: 'from-fuchsia-500 to-pink-500',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-fuchsia-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="services" 
      className="py-20 md:py-28 bg-white overflow-hidden scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs md:text-sm font-black text-[#F43F5E] uppercase tracking-widest bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-100">
            Our Services
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight font-display">
            What does our platform provide?
          </h2>
          <p className="text-sm md:text-base text-slate-500 font-semibold max-w-xl mx-auto">
            A comprehensive creative ecosystem crafted specifically to guide kids into positive online productivity.
          </p>
        </div>

        {/* Glassmorphism Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="relative rounded-3xl bg-white/70 backdrop-blur-md border border-slate-100 shadow-xl shadow-slate-200/40 p-6 md:p-8 pt-10 md:pt-12 overflow-hidden flex flex-col justify-between group"
            >
              {/* Gradient Top Border (3px) */}
              <div className={`h-1.5 w-full absolute top-0 left-0 bg-gradient-to-r ${service.gradient}`} />

              <div className="space-y-4">
                {/* Custom SVG Icon */}
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100/50 shadow-inner group-hover:rotate-12 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-base md:text-lg font-black text-slate-900 leading-snug group-hover:text-[#6D28D9] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 font-semibold leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Safe tag indicator */}
              <div className="pt-6 flex justify-end">
                <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                  🛡️ Moderator Approved
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
