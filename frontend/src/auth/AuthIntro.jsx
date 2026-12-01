import React from "react";
import { motion } from "motion/react";
import {
  LogIn,
  GraduationCap,
  UserRoundCheck,
  ArrowRight,
  Sparkles,
  Users,
  Trophy,
} from "lucide-react";

export default function AuthIntro({
  onLogin,
  onStudentRegister,
  onTeacherRegister,
  onBack,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-full bg-slate-950 text-white overflow-y-auto  [&::-webkit-scrollbar]:hidden"
    >
      {/* Background */}
      {/* <div className="relative min-h-full overflow-hidden scroll-hiden"> */}

      <div className="relative min-h-full overflow-hidden">
        {/* Decorative gradients */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-5 py-8 md:py-12">
          {/* Back */}
          <motion.button
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onBack}
            className="text-xs font-bold text-slate-300 hover:text-white bg-white/10 hover:bg-white/15 px-4 py-2 rounded-full transition"
          >
            ← Back
          </motion.button>

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mt-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-300 text-xs font-bold mb-5"
            >
              <Sparkles size={14} />
              Welcome to Alfa Kidz
            </motion.div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight">
              Let's get you
              <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-rose-400 bg-clip-text text-transparent">
                started!
              </span>
            </h1>

            <p className="mt-4 text-sm md:text-base text-slate-400 leading-6">
              Bring your talent to the world, learn new skills, compete with
              friends and become part of the Alfa Kidz community.
            </p>
          </div>

          {/* Small Features */}
          <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto mt-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
              <Trophy size={20} className="mx-auto mb-2 text-yellow-400" />
              <p className="text-[10px] md:text-xs font-bold text-slate-300">
                Challenges
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
              <Users size={20} className="mx-auto mb-2 text-violet-400" />
              <p className="text-[10px] md:text-xs font-bold text-slate-300">
                Friends
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
              <Sparkles size={20} className="mx-auto mb-2 text-rose-400" />
              <p className="text-[10px] md:text-xs font-bold text-slate-300">
                Rewards
              </p>
            </div>
          </div>

          {/* Auth Options */}
          <div className="max-w-2xl mx-auto mt-10 space-y-4">
            {/* LOGIN */}
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onLogin}
              className="w-full group bg-white text-slate-900 rounded-3xl p-5 flex items-center gap-4 text-left shadow-xl shadow-black/20"
            >
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-violet-100 flex items-center justify-center">
                <LogIn size={22} className="text-violet-600" />
              </div>

              <div className="flex-1">
                <h3 className="font-black text-sm md:text-base">Sign In</h3>

                <p className="text-xs text-slate-500 mt-1">
                  Already have an Alfa Kidz account?
                </p>
              </div>

              <ArrowRight
                size={20}
                className="text-slate-400 group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            {/* STUDENT */}
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onStudentRegister}
              className="w-full group bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl p-5 flex items-center gap-4 text-left shadow-xl shadow-violet-900/20"
            >
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-white/15 flex items-center justify-center">
                <GraduationCap size={24} className="text-white" />
              </div>

              <div className="flex-1">
                <h3 className="font-black text-sm md:text-base">
                  Register as Student
                </h3>

                <p className="text-xs text-violet-100 mt-1">
                  Create your account and start your journey.
                </p>
              </div>

              <ArrowRight
                size={20}
                className="text-white/70 group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            {/* TEACHER */}
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onTeacherRegister}
              className="w-full group bg-gradient-to-r from-rose-500 to-orange-500 rounded-3xl p-5 flex items-center gap-4 text-left shadow-xl shadow-rose-900/20"
            >
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-white/15 flex items-center justify-center">
                <UserRoundCheck size={23} className="text-white" />
              </div>

              <div className="flex-1">
                <h3 className="font-black text-sm md:text-base">
                  Register as Teacher / Counselor
                </h3>

                <p className="text-xs text-rose-100 mt-1">
                  Join Alfa Kidz as an educator or counselor.
                </p>
              </div>

              <ArrowRight
                size={20}
                className="text-white/70 group-hover:translate-x-1 transition-transform"
              />
            </motion.button>
          </div>

          {/* Bottom */}
          <p className="text-center text-[10px] md:text-xs text-slate-500 mt-8">
            Learn • Compete • Create • Grow
          </p>
        </div>
      </div>
    </motion.div>
  );
}
