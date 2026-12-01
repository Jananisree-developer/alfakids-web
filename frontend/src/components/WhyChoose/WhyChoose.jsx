import React from 'react';
import { motion } from 'motion/react';

export default function WhyChoose({ onLearnMoreClick }) {
  const cards = [
    {
      title: 'Kids Learning Platform',
      description: 'A customized educational curriculum built with gamification elements to keep learning fun and rewarding.',
      color: 'from-violet-500 to-indigo-600',
      shadowColor: 'hover:shadow-violet-500/10',
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#6D28D9" fillOpacity="0.1" />
          <path d="M30 40 L50 25 L70 40 L50 55 Z" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 40 L30 65 L50 80 L70 65 L70 40" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 55 L50 80" stroke="#6D28D9" strokeWidth="3" />
          <circle cx="50" cy="25" r="4" fill="#FBBF24" />
        </svg>
      )
    },
    {
      title: 'Register for Kids Talent Showcase',
      description: 'Weekly open stages for dance, arts, coding, and speech, where children earn recognition.',
      color: 'from-rose-500 to-pink-600',
      shadowColor: 'hover:shadow-rose-500/10',
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#F43F5E" fillOpacity="0.1" />
          <path d="M50 30 C45 30 40 35 40 40 L40 55 C40 60 45 65 50 65 C55 65 60 60 60 55 L60 40 C60 35 55 30 50 30 Z" stroke="#F43F5E" strokeWidth="3" />
          <path d="M35 50 A15 15 0 0 0 65 50" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 65 L50 78 M40 78 L60 78" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
          <path d="M72 32 L78 38 M78 32 L72 38" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: 'AI & Robotics Learning',
      description: 'Hands-on virtual classes and challenges in prompt engineering, block coding, and basic electronics.',
      color: 'from-amber-500 to-orange-600',
      shadowColor: 'hover:shadow-amber-500/10',
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#FBBF24" fillOpacity="0.1" />
          <rect x="32" y="38" width="36" height="26" rx="8" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="43" cy="48" r="3" fill="#FBBF24" />
          <circle cx="57" cy="48" r="3" fill="#FBBF24" />
          <path d="M48 56 Q50 59 52 56" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 38 L50 28 M45 28 L55 28" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 51 L25 51 M68 51 L75 51" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: 'Online Skill Development',
      description: 'Specially tailored lessons in leadership, financial literacy, communication, and emotional intelligence.',
      color: 'from-emerald-500 to-teal-600',
      shadowColor: 'hover:shadow-emerald-500/10',
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#10B981" fillOpacity="0.1" />
          <path d="M35 70 L35 45 A15 15 0 0 1 65 45 L65 70" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <path d="M25 70 L75 70" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 45 L50 25 M42 33 L50 25 L58 33" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="53" r="5" fill="#F43F5E" />
        </svg>
      )
    },
    {
      title: 'Motivational Speakers',
      description: 'Inspirational interactive chats with child prodigies, young athletes, and creative geniuses.',
      color: 'from-blue-500 to-indigo-600',
      shadowColor: 'hover:shadow-blue-500/10',
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#3B82F6" fillOpacity="0.1" />
          <path d="M32 45 H48 L64 30 V70 L48 55 H32 Z" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 42 A8 8 0 0 1 72 58" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <path d="M78 35 A15 15 0 0 1 78 65" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: 'Expert Educators',
      description: 'Vetted courses taught by award-winning school teachers and professional child coaches.',
      color: 'from-fuchsia-500 to-purple-600',
      shadowColor: 'hover:shadow-fuchsia-500/10',
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#D946EF" fillOpacity="0.1" />
          <path d="M30 40 L50 28 L70 40 L50 52 Z" fill="#D946EF" fillOpacity="0.2" stroke="#D946EF" strokeWidth="3" strokeLinejoin="round" />
          <path d="M38 48 V65 C38 68 43 72 50 72 C57 72 62 68 62 65 V48" stroke="#D946EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 41 V62" stroke="#D946EF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="68" cy="63" r="3" fill="#D946EF" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="why-choose" 
      className="py-20 md:py-28 bg-[#F8FAFC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs md:text-sm font-black text-[#6D28D9] uppercase tracking-widest bg-violet-50 px-3.5 py-1.5 rounded-full border border-violet-100">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight font-display">
            Why Parents & Kids Love{' '}
            <span className="bg-gradient-to-r from-[#6D28D9] via-[#F43F5E] to-[#FBBF24] bg-clip-text text-transparent">
              Alfa Kidz
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 font-semibold max-w-xl mx-auto">
            We merge standard core learning with creative showcases to build highly active, healthy screen time habits.
          </p>
        </div>

        {/* Six Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className={`bg-white rounded-3xl p-6 md:p-8 border border-slate-100 hover:border-transparent relative shadow-xl shadow-slate-100/30 transition-all duration-300 flex flex-col justify-between group overflow-hidden ${card.shadowColor}`}
            >
              {/* Premium Gradient Hover Border */}
              <div className="absolute inset-0 p-[2px] rounded-3xl bg-gradient-to-br from-transparent to-transparent group-hover:from-[#6D28D9] group-hover:via-[#F43F5E] group-hover:to-[#FBBF24] transition-all duration-500 -z-10" />
              <div className="absolute inset-0 bg-white rounded-3xl -z-20" />

              <div className="space-y-6">
                {/* SVG Illustration Container */}
                <div className="w-18 h-18 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {card.icon}
                </div>

                {/* Heading & Desc */}
                <div className="space-y-2">
                  <h3 className="text-base md:text-lg font-black text-slate-900 group-hover:text-[#6D28D9] transition-colors leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 font-semibold leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6">
                <button
                  onClick={() => onLearnMoreClick(card.title)}
                  className="inline-flex items-center gap-1 text-xs font-black text-[#6D28D9] group-hover:text-[#F43F5E] transition-colors uppercase tracking-wider cursor-pointer"
                >
                  <span>Learn More</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
