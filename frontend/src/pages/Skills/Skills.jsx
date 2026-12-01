import { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { skillsData } from '../../data';
import { BookOpen, Award, CheckCircle2, Play, Sparkles, Star } from 'lucide-react';

export default function SkillsHub() {
  const [activeSkillId, setActiveSkillId] = useState(null);
  const [completedLessons, setCompletedLessons] = useState({
    'skill-1': 3, // Python coding: 3 lessons completed out of 12
    'skill-2': 1, // AI & prompting: 1 lesson completed out of 8
    'skill-3': 0
  });

  const activeSkill = skillsData.find(s => s.id === activeSkillId) || null;

  const skillLessons = [
    { title: "Introduction to variables & printing text", duration: "10 mins", unlocked: true },
    { title: "Control statements: if/else logic", duration: "12 mins", unlocked: true },
    { title: "Loops: while & for loops in Python", duration: "15 mins", unlocked: true },
    { title: "Functions & basic arithmetic logic", duration: "14 mins", unlocked: false },
    { title: "Coding your very first rock-paper-scissors game", duration: "20 mins", unlocked: false }
  ];

  const handleCompleteLesson = (skillId) => {
    setCompletedLessons(prev => {
      const current = prev[skillId] || 0;
      const foundSkill = skillsData.find(s => s.id === skillId);
      if (foundSkill && current < foundSkill.lessons) {
        return { ...prev, [skillId]: current + 1 };
      }
      return prev;
    });
  };

  return (
    <div className="p-4 max-w-lg mx-auto bg-[#F8FAFC]">
      <SEO 
        title={activeSkill ? `${activeSkill.title} | Future Skills` : "Future Skills"}
        description={activeSkill ? activeSkill.description : "Develop coding, AI, robotics, communication, leadership, and creative skills."}
        keywords="future skills, coding for kids, AI prompt engineering, robotics, communication skills, leadership, AlfaKidz"
        schemaType="Course"
        schemaData={{
          title: activeSkill ? activeSkill.title : "Future Skills Curriculum",
          description: activeSkill ? activeSkill.description : "Interactive micro-lessons to build essential 21st-century skills"
        }}
      />
      
      {/* Title */}
      <div className="mb-6">
        <span className="bg-[#7C3AED]/10 text-[#7C3AED] text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">Future Skills Builder</span>
        <h1 className="text-2xl font-black text-slate-800 mt-2 flex items-center gap-1.5">
          🧠 Skills Hub
        </h1>
        <p className="text-xs text-[#6B7280]">Interactive micro-lessons to build essential 21st-century skills!</p>
      </div>

      {activeSkill === null ? (
        <div className="space-y-4">
          {/* Skill card listing */}
          {skillsData.map((skill) => {
            const completed = completedLessons[skill.id] || 0;
            const progressPct = (completed / skill.lessons) * 100;

            return (
              <div 
                key={skill.id}
                onClick={() => setActiveSkillId(skill.id)}
                className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-95 cursor-pointer transition-all flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl shadow-inner shrink-0">
                    {skill.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-slate-800 text-sm truncate">{skill.title}</h3>
                    <p className="text-[11px] text-slate-500 leading-normal mt-0.5 line-clamp-1">{skill.description}</p>
                    
                    {/* Lesson tracker & progress */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] text-indigo-600 font-bold">{completed}/{skill.lessons} Lessons</span>
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full font-bold whitespace-nowrap">
                    ⭐ +{skill.xpPoints} XP
                  </span>
                  <div className="text-[10px] text-slate-400 font-bold mt-1.5">START &rarr;</div>
                </div>
              </div>
            );
          })}

          {/* AI Interactive learning banner */}
          <div className="bg-gradient-to-br from-indigo-900 to-[#7C3AED] text-white p-5 rounded-3xl relative overflow-hidden shadow-lg mt-6">
            <div className="absolute right-0 top-0 transform translate-x-4 -translate-y-4 opacity-5">
              <Sparkles size={120} />
            </div>
            <span className="bg-white/20 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">AI Powered Mentor</span>
            <h3 className="text-sm font-bold mt-2">Interactive Quiz & Help</h3>
            <p className="text-xs text-white/80 mt-1 leading-relaxed">Stuck on any lesson? Ask our integrated Gemini Coding Assistant directly for interactive step-by-step assistance!</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-right-10 duration-200">
          
          {/* Header detail */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm relative">
            <button 
              onClick={() => setActiveSkillId(null)}
              className="absolute top-4 right-4 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl"
            >
              &larr; Back
            </button>

            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl bg-slate-50 p-2 rounded-2xl shadow-inner">{activeSkill.icon}</span>
              <div>
                <h2 className="text-base font-black text-slate-800">{activeSkill.title}</h2>
                <span className="text-[10px] text-slate-400">Master Level Pathway</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">{activeSkill.description}</p>
            
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#5B5FEF]">
                  Completed: {completedLessons[activeSkill.id] || 0} / {activeSkill.lessons}
                </span>
                <span className="text-xs text-slate-300">|</span>
                <span className="text-xs font-bold text-amber-500 flex items-center gap-0.5">
                  ⭐ +{activeSkill.xpPoints} XP Award
                </span>
              </div>
            </div>
          </div>

          {/* Lessons list details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">📚 Pathway Curriculum</h3>

            {skillLessons.map((lesson, index) => {
              const currentCompleted = completedLessons[activeSkill.id] || 0;
              const isFinished = index < currentCompleted;
              const isLocked = index > currentCompleted;

              return (
                <div 
                  key={index}
                  className={`p-4 rounded-3xl border flex items-center justify-between gap-4 transition-all ${
                    isFinished 
                      ? 'bg-emerald-50/50 border-emerald-100/50 text-emerald-900' 
                      : isLocked 
                      ? 'bg-slate-50 border-slate-100 text-slate-400 opacity-60' 
                      : 'bg-white border-slate-100 text-slate-800 shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                      isFinished 
                        ? 'bg-emerald-500 text-white' 
                        : isLocked 
                        ? 'bg-slate-100 text-slate-400' 
                        : 'bg-[#5B5FEF] text-white'
                    }`}>
                      {isFinished ? '✓' : index + 1}
                    </span>
                    
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs truncate">{lesson.title}</h4>
                      <p className="text-[9px] text-slate-400 mt-0.5">{lesson.duration}</p>
                    </div>
                  </div>

                  {!isLocked && !isFinished && (
                    <button
                      onClick={() => {
                        handleCompleteLesson(activeSkill.id);
                        alert(`🎉 Awesome job! You completed Lesson ${index + 1}: "${lesson.title}" and earned +25 XP!`);
                      }}
                      className="bg-emerald-500 text-white font-bold text-[10px] px-3.5 py-2 rounded-xl hover:bg-emerald-600 active:scale-95 shadow-sm whitespace-nowrap transition-all"
                    >
                      <Play size={10} className="inline-block mr-1 fill-current" /> Learn Now
                    </button>
                  )}
                  {isFinished && (
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-100/60 px-2 py-0.5 rounded-full">Finished</span>
                  )}
                  {isLocked && (
                    <span className="text-[10px] text-slate-400 font-bold bg-slate-100 px-2.5 py-1 rounded-full">🔒 Locked</span>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
