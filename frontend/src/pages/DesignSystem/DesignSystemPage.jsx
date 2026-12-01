import React, { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Palette, Type, Sliders, Layers, Play, CheckCircle, 
  Search, ArrowRight, Eye, ThumbsUp, MessageSquare, Video, 
  Award, Flame, Gift, Trophy, Lock, Users, Calendar, Home, 
  Settings, Bell, Share2, Bookmark, Camera, Download, Upload, 
  School, Heart, ChevronRight, Menu, HelpCircle, ArrowUpRight, 
  Phone, Key, Shield, User, RefreshCw, BarChart2, Info, AlertTriangle, 
  XCircle, Clock, Trash2, Code, Copy, Layout, BookOpen, Smartphone, Laptop, EyeOff, Plus
} from 'lucide-react';

export default function DesignSystemPage({ onBackToHome }) {
  const [activeTab, setActiveTab] = useState('brand');
  const [copiedText, setCopiedText] = useState('');
  const [buttonLoading, setButtonLoading] = useState(false);
  const [buttonPressed, setButtonPressed] = useState('');
  const [otpVal, setOtpVal] = useState(['', '', '', '']);
  const [switchVal, setSwitchVal] = useState(false);
  const [inputText, setInputText] = useState('Awesome learning hub!');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [progressVal, setProgressVal] = useState(65);
  const [animationTrigger, setAnimationTrigger] = useState('none');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const triggerCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otpVal];
    newOtp[index] = value;
    setOtpVal(newOtp);
    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`ds-otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const colors = {
    brand: [
      { name: "Primary (Electric Indigo)", hex: "#5B5FEF", desc: "Main brand color, interactive elements", usage: "bg-[#5B5FEF]" },
      { name: "Secondary (Royal Blue)", hex: "#2A4365", desc: "Headers, deep contrast highlights", usage: "bg-[#2A4365]" },
      { name: "Accent (Cyber Pink)", hex: "#FF2E93", desc: "Viral events, Reels accents, likes", usage: "bg-[#FF2E93]" },
    ],
    status: [
      { name: "Success", hex: "#10B981", desc: "Completed tasks, unlocked level, claimed prizes", usage: "bg-[#10B981]" },
      { name: "Warning", hex: "#F59E0B", desc: "Pending review, high heat events", usage: "bg-[#F59E0B]" },
      { name: "Danger / Error", hex: "#EF4444", desc: "Expired items, errors, cancel actions", usage: "bg-[#EF4444]" },
      { name: "Info", hex: "#3B82F6", desc: "Tutorial flags, system logs, metadata", usage: "bg-[#3B82F6]" },
    ],
    shades: [
      { name: "Purple Shade (Light)", hex: "#EEF2FF", desc: "Soft background highlights", usage: "bg-[#EEF2FF]" },
      { name: "Purple Shade (Medium)", hex: "#818CF8", desc: "Accent border & text", usage: "bg-[#818CF8]" },
      { name: "Purple Shade (Dark)", hex: "#312E81", desc: "Dark mode headers", usage: "bg-[#312E81]" },
      { name: "Blue Shade (Light)", hex: "#EFF6FF", desc: "Card backdrops", usage: "bg-[#EFF6FF]" },
      { name: "Blue Shade (Dark)", hex: "#1E3A8A", desc: "Hero backgrounds", usage: "bg-[#1E3A8A]" },
      { name: "Pink Shade (Light)", hex: "#FDF2F8", desc: "Social highlights", usage: "bg-[#FDF2F8]" },
      { name: "Orange Shade", hex: "#FF7A00", desc: "Gamified streak fires", usage: "bg-[#FF7A00]" },
      { name: "Yellow Shade", hex: "#FBBF24", desc: "Gold stars & trophies", usage: "bg-[#FBBF24]" },
      { name: "Green Shade", hex: "#34D399", desc: "Unlocked milestones", usage: "bg-[#34D399]" }
    ],
    gradients: [
      { name: "Electric Sunrise", val: "from-[#5B5FEF] to-[#FF2E93]", desc: "Gamified social buttons & highlights" },
      { name: "Bouncy Sunset", val: "from-orange-500 to-pink-600", desc: "Interactive feed alerts and CTA banners" },
      { name: "Cyber Wave", val: "from-blue-600 to-indigo-700", desc: "Tech lessons and coding bento shells" },
      { name: "Emerald Forest", val: "from-emerald-400 to-teal-600", desc: "Claiming coins and success confirmation pages" },
      { name: "Golden Star", val: "from-amber-400 to-orange-500", desc: "Streak headers & trophy ranks" }
    ],
    neutrals: [
      { name: "Light Soft", hex: "#F8FAFC", desc: "App background", usage: "bg-[#F8FAFC]" },
      { name: "Slate border", hex: "#E2E8F0", desc: "Dividers and inputs", usage: "bg-[#E2E8F0]" },
      { name: "Slate Text", hex: "#64748B", desc: "Subtitles and descriptions", usage: "bg-[#64748B]" },
      { name: "Dark Text", hex: "#0F172A", desc: "Primary titles and headings", usage: "bg-[#0F172A]" },
      { name: "Glass", hex: "rgba(255,255,255,0.7)", desc: "Backdrop blur panels", usage: "bg-white/70" },
    ]
  };

  const spacing = [
    { name: "space-1", val: "4px", desc: "Micro gaps, icon-to-text", tw: "gap-1 / p-1" },
    { name: "space-2", val: "8px", desc: "Tight spacing, element sub-labels", tw: "gap-2 / p-2" },
    { name: "space-3", val: "12px", desc: "Card padding inside compact elements", tw: "gap-3 / p-3" },
    { name: "space-4", val: "16px", desc: "Standard grid gap, primary padding", tw: "gap-4 / p-4" },
    { name: "space-5", val: "20px", desc: "Bento layouts, container padding", tw: "gap-5 / p-5" },
    { name: "space-6", val: "24px", desc: "Section headings separation", tw: "gap-6 / p-6" },
    { name: "space-8", val: "32px", desc: "Hero component spacing", tw: "gap-8 / p-8" },
  ];

  const radii = [
    { name: "Small", tw: "rounded-md", val: "6px", desc: "Tags, small badges" },
    { name: "Medium", tw: "rounded-xl", val: "12px", desc: "Buttons, compact popups" },
    { name: "Large", tw: "rounded-2xl", val: "16px", desc: "Form inputs, preview frames" },
    { name: "XL", tw: "rounded-3xl", val: "24px", desc: "Platform feed cards, leaderboards" },
    { name: "2XL", tw: "rounded-[32px]", val: "32px", desc: "Hero hubs, dashboard panels" },
    { name: "Full", tw: "rounded-full", val: "9999px", desc: "Avatars, toggle pills, action FAB" }
  ];

  const shadows = [
    { name: "Small", tw: "shadow-xs", val: "0 1px 2px rgba(0,0,0,0.05)", desc: "Tags, flat buttons" },
    { name: "Medium", tw: "shadow-md", val: "0 4px 6px -1px rgba(0,0,0,0.1)", desc: "Cards, floating badges" },
    { name: "Large", tw: "shadow-lg", val: "0 10px 15px -3px rgba(0,0,0,0.1)", desc: "Dropdown elements, hover states" },
    { name: "Card Shadow", tw: "shadow-[0_8px_30px_rgb(0,0,0,0.02)]", val: "Ultra soft wide shadow", desc: "Standard feed cards" },
    { name: "Floating Shadow", tw: "shadow-[0_12px_40px_rgba(91,95,239,0.15)]", val: "Indigo glow accent shadow", desc: "FABs, highlights" },
    { name: "Popup Shadow", tw: "shadow-2xl", val: "0 25px 50px -12px rgba(0,0,0,0.25)", desc: "Modals, overlays, parent locks" },
    { name: "Button Shadow", tw: "shadow-[0_4px_0_#4338ca]", val: "Solid 3D retro button shadow", desc: "Duolingo / Supercell style buttons" }
  ];

  const badges = [
    { title: "Bronze Warrior", emoji: "🥉", rank: "Bronze", points: "500 XP", style: "bg-amber-100 text-amber-800 border-amber-200" },
    { title: "Silver Pioneer", emoji: "🥈", rank: "Silver", points: "1,500 XP", style: "bg-slate-100 text-slate-700 border-slate-200" },
    { title: "Gold Specialist", emoji: "🥇", rank: "Gold", points: "3,000 XP", style: "bg-yellow-100 text-yellow-800 border-yellow-200" },
    { title: "Platinum Master", emoji: "💎", rank: "Platinum", points: "5,000 XP", style: "bg-teal-50 text-teal-700 border-teal-200" },
    { title: "Diamond Legend", emoji: "👑", rank: "Diamond", points: "10,000 XP", style: "bg-blue-100 text-blue-800 border-blue-200" }
  ];

  const animationsList = [
    { id: 'bounce', label: 'Playful Bounce 🐰', hover: { scale: 1.1, y: -4 }, tap: { scale: 0.95 }, transition: { type: "spring", stiffness: 400, damping: 10 } },
    { id: 'pulse', label: 'Warm Pulse 💓', animate: { scale: [1, 1.05, 1] }, transition: { repeat: Infinity, duration: 1.5 } },
    { id: 'slide', label: 'Slide & Fade In ➡️', initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.4 } },
    { id: 'bouncy-tap', label: 'Supercell Button 3D Press 🎮', hover: { y: 1 }, tap: { y: 4, scale: 0.98 } }
  ];

  return (
    <div id="alfakidz-design-system-page" className="min-h-full bg-slate-50 font-sans text-slate-800 selection:bg-indigo-200">
      <SEO 
        title="Design System"
        description="AlfaKidz UI kit, design manual, color tokens, and interactive components."
        noIndex={true}
      />
      
      {/* Simulation Header */}
      <div className="bg-slate-900 text-white px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#5B5FEF] rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-indigo-500/20 font-black animate-bounce shrink-0">
            🎨
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight uppercase flex items-center gap-1.5">
              AlfaKidz UI Kit <span className="text-[10px] bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 px-2 py-0.5 rounded-md font-extrabold">v2.0 MASTERED</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-semibold">Interactive UI components playground & design system catalog</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={onBackToHome}
            className="bg-[#5B5FEF] hover:bg-indigo-600 px-4 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer shadow-lg active:scale-95 flex items-center gap-1.5 border border-white/10"
          >
            &larr; Back to App
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.01)] sticky top-24">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Design Manual</h2>
            <div className="space-y-1.5">
              {[
                { id: 'brand', label: '1. Colors & Gradients', icon: Palette, color: 'text-indigo-500 bg-indigo-50' },
                { id: 'typography-tokens', label: '2. Typography & Tokens', icon: Type, color: 'text-pink-500 bg-pink-50' },
                { id: 'buttons', label: '3. Interactive Buttons', icon: Sliders, color: 'text-amber-500 bg-amber-50' },
                { id: 'inputs', label: '4. Inputs & Textareas', icon: Laptop, color: 'text-emerald-500 bg-emerald-50' },
                { id: 'selectors-toggles', label: '5. Selectors & Switches', icon: CheckCircle, color: 'text-sky-500 bg-sky-50' },
                { id: 'visual-elements', label: '6. Cards & Indicators', icon: Layers, color: 'text-purple-500 bg-purple-50' },
                { id: 'feedback-states', label: '7. Feedback & Modals', icon: Info, color: 'text-red-500 bg-red-50' },
                { id: 'icons-animations', label: '8. Icons & Motion', icon: Sparkles, color: 'text-blue-500 bg-blue-50' }
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left text-xs font-black transition-all select-none cursor-pointer ${
                      isSelected 
                        ? 'bg-slate-900 text-white shadow-md' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? 'bg-[#5B5FEF]/20 text-indigo-300' : item.color}`}>
                      <Icon size={14} />
                    </div>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
              <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">Target Aesthetic</span>
              <div className="flex flex-wrap justify-center gap-1 mt-2.5">
                {["Duolingo", "Supercell", "Disney", "Roblox", "TikTok"].map((tag) => (
                  <span key={tag} className="text-[8px] font-black bg-slate-100 text-slate-600 border border-slate-200/50 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Panel Area */}
        <div className="lg:col-span-3 space-y-6">
          
          <AnimatePresence mode="wait">
            
            {/* TAB 1: COLORS & GRADIENTS */}
            {activeTab === 'brand' && (
              <motion.div
                key="brand"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Brand Identity Header */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-5">
                  <div className="flex items-center gap-2">
                    <Palette size={18} className="text-[#5B5FEF]" />
                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">1. Brand Identity</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] text-indigo-600 font-extrabold uppercase tracking-widest block">Logo Design & Icon</span>
                        <div className="flex items-center gap-3 mt-1.5">
                          <div className="w-12 h-12 bg-gradient-to-tr from-[#5B5FEF] to-indigo-600 rounded-3xl flex items-center justify-center text-2xl shadow-md border-b-4 border-indigo-800 text-white font-black select-none">
                            A
                          </div>
                          <div>
                            <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none">AlfaKidz</h3>
                            <p className="text-[10px] text-[#5B5FEF] font-extrabold uppercase tracking-wider mt-1">Gamified Social Learning</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block">Tagline</span>
                        <p className="text-xs font-black text-slate-800">"Learn, Create, Level Up! 🚀"</p>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block">Brand Voice</span>
                        <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                          Friendly, bubbly, and encouraging. Never clinical. We use rich emojis, active game states, and celebrate every level up like a carnival.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 bg-slate-50 p-4 rounded-3xl border border-slate-100">
                      <div>
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block">Our Mission</span>
                        <p className="text-xs text-slate-600 font-semibold leading-relaxed mt-1">
                          To empower kids to master essential future skills (Creative Arts, Coding, STEM, Sports) through gamified challenges, peer-to-peer social learning, and safe physical active play.
                        </p>
                      </div>

                      <div>
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block">Clear Space & Minimum Size</span>
                        <p className="text-xs text-slate-600 font-semibold leading-relaxed mt-1">
                          Maintain a minimum of <span className="font-extrabold">16px (1rem)</span> clear padding around the logo. Minimum digital display height is <span className="font-extrabold">32px</span>.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color Palette Matrix */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div>
                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">2. Color Palette Matrix</h2>
                    <p className="text-[11px] text-slate-400 font-semibold mt-1">Click any color card to copy HEX value to clipboard!</p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-wider mb-2.5">Primary & Accent brand</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {colors.brand.map((c) => (
                          <div 
                            key={c.hex}
                            onClick={() => triggerCopy(c.hex, c.name)}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-2xl p-3.5 flex items-center gap-3.5 cursor-pointer transition-all active:scale-98"
                          >
                            <div className={`w-11 h-11 rounded-xl shadow-inner ${c.usage} shrink-0`} />
                            <div className="min-w-0">
                              <span className="text-xs font-black text-slate-800 block truncate">{c.name}</span>
                              <code className="text-[10px] text-[#5B5FEF] font-extrabold tracking-wider">{c.hex}</code>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-black text-emerald-600 uppercase tracking-wider mb-2.5">Status Colors</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        {colors.status.map((c) => (
                          <div 
                            key={c.hex}
                            onClick={() => triggerCopy(c.hex, c.name)}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-2xl p-3.5 flex items-center gap-3.5 cursor-pointer transition-all active:scale-98"
                          >
                            <div className={`w-11 h-11 rounded-xl shadow-inner ${c.usage} shrink-0`} />
                            <div className="min-w-0">
                              <span className="text-xs font-black text-slate-800 block truncate">{c.name}</span>
                              <code className="text-[10px] text-emerald-600 font-extrabold tracking-wider">{c.hex}</code>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-black text-amber-600 uppercase tracking-wider mb-2.5">Gamified Shades</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {colors.shades.map((c) => (
                          <div 
                            key={c.hex}
                            onClick={() => triggerCopy(c.hex, c.name)}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-2xl p-3.5 flex items-center gap-3.5 cursor-pointer transition-all active:scale-98"
                          >
                            <div className={`w-11 h-11 rounded-xl shadow-inner ${c.usage} shrink-0`} />
                            <div className="min-w-0">
                              <span className="text-xs font-black text-slate-800 block truncate">{c.name}</span>
                              <code className="text-[10px] text-slate-400 font-semibold tracking-wider">{c.hex}</code>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gradients Guide */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-4">
                  <div>
                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">3. Color Gradients</h2>
                    <p className="text-[11px] text-slate-400 font-semibold mt-1">Premium double-stop gradients for rich visual headers.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {colors.gradients.map((g, idx) => (
                      <div 
                        key={idx}
                        onClick={() => triggerCopy(g.val, g.name)}
                        className="bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 p-4 rounded-3xl flex items-center gap-4 cursor-pointer transition-all active:scale-98"
                      >
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${g.val} shadow-md shrink-0`} />
                        <div className="min-w-0">
                          <span className="text-xs font-black text-slate-800 block">{g.name}</span>
                          <span className="text-[10px] text-slate-500 font-semibold block truncate">{g.desc}</span>
                          <code className="text-[9px] text-[#5B5FEF] font-mono mt-1 block">bg-gradient-to-tr {g.val}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: TYPOGRAPHY & DESIGN TOKENS */}
            {activeTab === 'typography-tokens' && (
              <motion.div
                key="typography-tokens"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Typography Matrix */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div className="flex items-center gap-2">
                    <Type size={18} className="text-[#5B5FEF]" />
                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Typography Hierarchy</h2>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="text-[9px] text-indigo-600 font-extrabold uppercase tracking-widest block">H1 Display Headline (Playful Title)</span>
                      <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none font-sans">
                        Learn & Play! 🎮
                      </h1>
                      <code className="text-[9px] text-slate-400 block pt-1">text-3xl font-black tracking-tight leading-none</code>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="text-[9px] text-pink-600 font-extrabold uppercase tracking-widest block">H2 Section Header (Hero sub-panels)</span>
                      <h2 className="text-xl font-extrabold text-slate-800 tracking-tight leading-snug">
                        Discover Daily Challenges
                      </h2>
                      <code className="text-[9px] text-slate-400 block pt-1">text-xl font-extrabold tracking-tight leading-snug</code>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="text-[9px] text-amber-600 font-extrabold uppercase tracking-widest block">H3 Card Title (Default compact view)</span>
                      <h3 className="text-sm font-black text-slate-800">
                        Awesome Video Star Award
                      </h3>
                      <code className="text-[9px] text-slate-400 block pt-1">text-sm font-black</code>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="text-[9px] text-emerald-600 font-extrabold uppercase tracking-widest block">Body & Descriptions</span>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        AlfaKidz is a secure playground built in collaboration with teachers and active gamified game experts.
                      </p>
                      <code className="text-[9px] text-slate-400 block pt-1">text-xs text-slate-600 font-medium leading-relaxed</code>
                    </div>
                  </div>
                </div>

                {/* Shadows & Radii */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Shadows */}
                  <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Design Shadows</h3>
                    <div className="space-y-3">
                      {shadows.map((sh, idx) => (
                        <div 
                          key={idx}
                          onClick={() => triggerCopy(sh.tw, sh.name)}
                          className="bg-slate-50 hover:bg-slate-100 border border-slate-100 p-3 rounded-2xl flex items-center justify-between cursor-pointer transition-all"
                        >
                          <div>
                            <span className="text-xs font-black text-slate-800 block">{sh.name}</span>
                            <span className="text-[9px] text-slate-400 font-semibold">{sh.desc}</span>
                          </div>
                          <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-wider bg-white rounded-lg border border-slate-200 ${sh.tw}`}>
                            Preview
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Radii */}
                  <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Border Radii</h3>
                    <div className="space-y-3">
                      {radii.map((r, idx) => (
                        <div 
                          key={idx}
                          onClick={() => triggerCopy(r.tw, r.name)}
                          className="bg-slate-50 hover:bg-slate-100 border border-slate-100 p-3 rounded-2xl flex items-center justify-between cursor-pointer transition-all"
                        >
                          <div>
                            <span className="text-xs font-black text-slate-800 block">{r.name}</span>
                            <span className="text-[9px] text-slate-400 font-semibold">{r.desc} ({r.val})</span>
                          </div>
                          <div className={`w-8 h-8 bg-[#5B5FEF] ${r.tw} border border-indigo-600 shadow-xs shrink-0`} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacing Matrix */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-4">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">4. Spacing Hierarchy</h3>
                  <p className="text-[11px] text-slate-400 font-semibold mt-1">Strict proportional layout offsets used for padding and grid gaps.</p>
                  
                  <div className="space-y-3">
                    {spacing.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-slate-700 min-w-[70px]">{s.name}</span>
                          <span className="text-slate-400 font-semibold">({s.val})</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="h-2 bg-indigo-500 rounded-full" style={{ width: `${(idx + 1) * 16}px` }} />
                          <code className="text-[10px] text-[#5B5FEF] font-extrabold bg-indigo-50 px-2 py-0.5 rounded-md">{s.tw}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: BUTTONS PLAYGROUND */}
            {activeTab === 'buttons' && (
              <motion.div
                key="buttons"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Button Library Card */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sliders size={18} className="text-[#5B5FEF]" />
                      <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Interactive Button Library</h2>
                    </div>
                    <span className="text-[10px] bg-amber-500/10 text-amber-600 px-2.5 py-1 rounded-full font-black uppercase">
                      14 Styles with States
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-400 font-semibold">
                    Showcasing all state variations. Interactive hover and bouncy tap effects are baked-in using Framer Motion.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Primary, Secondary, Outline, Ghost */}
                    <div className="space-y-5 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-2">Core Triggers</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-[9px] text-[#5B5FEF] font-black uppercase block mb-1.5">Primary (3D Bouncy Press)</span>
                          <button className="w-full bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-xs py-3 px-5 rounded-2xl shadow-[0_4px_0_#4338ca] hover:shadow-[0_2px_0_#4338ca] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                            Primary CTA
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 font-black uppercase block mb-1.5">Secondary (Bouncy Gray Border)</span>
                          <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs py-3 px-5 rounded-2xl border-b-4 border-slate-300 hover:translate-y-[1px] active:translate-y-[3px] active:border-b-0 transition-all cursor-pointer">
                            Secondary Trigger
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 font-black uppercase block mb-1.5">Outline (Sleek Clean Borders)</span>
                          <button className="w-full bg-white hover:bg-slate-50 text-slate-600 font-black text-xs py-3 px-5 rounded-2xl border-2 border-slate-200 active:scale-98 transition-all cursor-pointer">
                            Outline Action
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 font-black uppercase block mb-1.5">Ghost (Silent flat buttons)</span>
                          <button className="w-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 font-black text-xs py-2.5 px-5 rounded-2xl transition-all cursor-pointer">
                            Ghost Option
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Danger, Success, Gradient, Disabled */}
                    <div className="space-y-5 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-2">Status & Gamified CTAs</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-[9px] text-red-500 font-black uppercase block mb-1.5">Danger (Warning Alerts)</span>
                          <button className="w-full bg-red-500 hover:bg-red-600 text-white font-black text-xs py-3 px-5 rounded-2xl shadow-[0_4px_0_#991b1b] hover:shadow-[0_2px_0_#991b1b] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                            Danger Action 🛑
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-emerald-500 font-black uppercase block mb-1.5">Success (Claiming prizes)</span>
                          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs py-3 px-5 rounded-2xl shadow-[0_4px_0_#065f46] hover:shadow-[0_2px_0_#065f46] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer">
                            Claim Reward 🎁
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-indigo-600 font-black uppercase block mb-1.5">Gradient Sunset (Premium VIP)</span>
                          <button className="w-full bg-gradient-to-tr from-orange-500 to-pink-600 text-white font-black text-xs py-3.5 px-5 rounded-2xl shadow-lg active:scale-95 hover:brightness-105 transition-all cursor-pointer">
                            Super Creator Challenge 🔥
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-400 font-black uppercase block mb-1.5">Disabled State</span>
                          <button disabled className="w-full bg-slate-100 text-slate-400 font-black text-xs py-3 px-5 rounded-2xl border border-slate-200 cursor-not-allowed">
                            Locked Challenge 🔒
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Extra Sizes & Interactive Triggers */}
                  <div className="p-5 bg-slate-50/50 rounded-3xl border border-slate-100 space-y-4">
                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Loading, Sizes & Action FAB</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Loading & Toggle States */}
                      <div className="space-y-3">
                        <span className="text-[9px] text-slate-400 font-black uppercase block">State: Loading</span>
                        <button 
                          onClick={() => {
                            setButtonLoading(true);
                            setTimeout(() => setButtonLoading(false), 2000);
                          }}
                          className="w-full bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-xs py-3 px-5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-md"
                        >
                          {buttonLoading ? (
                            <>
                              <RefreshCw size={14} className="animate-spin text-white" />
                              <span>Loading...</span>
                            </>
                          ) : (
                            <span>Trigger 2s Load</span>
                          )}
                        </button>
                      </div>

                      {/* Size Variations */}
                      <div className="space-y-3">
                        <span className="text-[9px] text-slate-400 font-black uppercase block">Sizes (Small, Medium, Large)</span>
                        <div className="flex items-center gap-2 flex-wrap">
                          <button className="bg-slate-900 text-white font-black text-[9px] py-1.5 px-3 rounded-lg uppercase tracking-wider">SM</button>
                          <button className="bg-[#5B5FEF] text-white font-black text-[11px] py-2.5 px-4 rounded-xl uppercase tracking-wider">MD</button>
                          <button className="bg-gradient-to-r from-[#5B5FEF] to-pink-500 text-white font-black text-xs py-3.5 px-6 rounded-2xl uppercase tracking-wider shadow-md">LG</button>
                        </div>
                      </div>

                      {/* Icon Buttons & FAB */}
                      <div className="space-y-3">
                        <span className="text-[9px] text-slate-400 font-black uppercase block">Icon Button & Floating FAB</span>
                        <div className="flex items-center gap-4">
                          <button className="w-10 h-10 bg-[#5B5FEF] hover:bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-md active:scale-95 transition-all shrink-0 cursor-pointer">
                            <Plus size={18} strokeWidth={3} />
                          </button>
                          <button className="w-12 h-12 bg-gradient-to-tr from-[#5B5FEF] to-[#FF2E93] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-indigo-500/20 active:scale-95 hover:scale-105 transition-all shrink-0 cursor-pointer">
                            <Sparkles size={20} className="text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: INPUTS Showcase */}
            {activeTab === 'inputs' && (
              <motion.div
                key="inputs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Inputs Guide */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Laptop size={18} className="text-[#5B5FEF]" />
                      <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Form Inputs & Fields</h2>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-full font-black uppercase">
                      All States Demonstrated
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic states */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block mb-1.5">
                          1. Default Input
                        </label>
                        <input 
                          type="text" 
                          placeholder="Your real name..." 
                          className="w-full bg-slate-50/50 border-2 border-slate-100 hover:border-slate-200 text-xs font-semibold p-3.5 rounded-2xl outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-indigo-500 uppercase tracking-wider block mb-1.5">
                          2. Focused State (Interactive Indigo Glow)
                        </label>
                        <input 
                          type="text" 
                          autoFocus
                          placeholder="Type your username..." 
                          className="w-full bg-white border-2 border-[#5B5FEF] ring-4 ring-indigo-500/10 text-xs font-semibold p-3.5 rounded-2xl outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-red-500 uppercase tracking-wider block mb-1.5">
                          3. Error State (Failed Verification)
                        </label>
                        <div className="relative">
                          <input 
                            type="text" 
                            defaultValue="NotSymmetricName!"
                            className="w-full bg-red-50/20 border-2 border-red-500 text-xs font-semibold p-3.5 pr-10 rounded-2xl outline-none text-red-900"
                          />
                          <AlertTriangle className="absolute right-3.5 top-3.5 text-red-500" size={16} />
                        </div>
                        <p className="text-[9px] text-red-500 font-semibold mt-1">Username must contain letters and numbers only.</p>
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-emerald-500 uppercase tracking-wider block mb-1.5">
                          4. Success State (Verified)
                        </label>
                        <div className="relative">
                          <input 
                            type="text" 
                            defaultValue="alex_is_epic_kid"
                            className="w-full bg-emerald-50/20 border-2 border-emerald-500 text-xs font-semibold p-3.5 pr-10 rounded-2xl outline-none text-emerald-900"
                          />
                          <CheckCircle className="absolute right-3.5 top-3.5 text-emerald-500" size={16} />
                        </div>
                      </div>
                    </div>

                    {/* Complex controls */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">
                          5. Disabled State
                        </label>
                        <input 
                          type="text" 
                          disabled
                          value="Locked account details" 
                          className="w-full bg-slate-100 border-2 border-slate-200 text-xs font-semibold p-3.5 rounded-2xl outline-none text-slate-400 cursor-not-allowed"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block mb-1.5">
                          6. Search Input Field
                        </label>
                        <div className="relative">
                          <input 
                            type="text" 
                            placeholder="Search skills, schools..." 
                            className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-semibold p-3.5 pl-10 rounded-2xl outline-none"
                          />
                          <Search className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block mb-1.5">
                          7. Password Field with Visibility Toggle
                        </label>
                        <div className="relative">
                          <input 
                            type={isPasswordVisible ? "text" : "password"} 
                            placeholder="Choose safe passcode..." 
                            className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-semibold p-3.5 pr-10 rounded-2xl outline-none"
                          />
                          <button 
                            type="button"
                            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                            className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                          >
                            {isPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block mb-1.5">
                          8. Textarea Component
                        </label>
                        <textarea 
                          rows={2.5}
                          placeholder="Tell us about yourself! Your favorite games, hobbies, and sports..." 
                          className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-semibold p-3.5 rounded-2xl outline-none placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* OTP & UPLOAD inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 bg-slate-50/50 border border-slate-100 rounded-3xl mt-4">
                    
                    {/* OTP Input */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">9. OTP Code Verification (4-Digits)</span>
                      <div className="flex gap-3">
                        {[0, 1, 2, 3].map((val) => (
                          <input 
                            key={val}
                            id={`ds-otp-${val}`}
                            type="text" 
                            maxLength={1}
                            value={otpVal[val]}
                            onChange={(e) => handleOtpChange(val, e.target.value)}
                            className="w-12 h-12 bg-white border-2 border-slate-200 focus:border-[#5B5FEF] text-center text-sm font-black rounded-2xl outline-none transition-all"
                          />
                        ))}
                      </div>
                      <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">Enter the 4-digit security code sent to your parent's phone.</p>
                    </div>

                    {/* Upload File Input */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">10. Drag & Drop Upload Container</span>
                      <div className="border-2 border-dashed border-slate-200 bg-white hover:border-[#5B5FEF] rounded-2xl p-4 text-center cursor-pointer transition-all">
                        <Upload className="mx-auto text-slate-400" size={18} />
                        <span className="text-xs font-black text-slate-700 block mt-1.5">Upload Challenge Entry</span>
                        <span className="text-[9px] text-slate-400 font-semibold mt-0.5 block">Drag and drop file or click to browse (MP4, PNG up to 15MB)</span>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 5: SELECTORS & TOGGLES */}
            {activeTab === 'selectors-toggles' && (
              <motion.div
                key="selectors-toggles"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-[#5B5FEF]" />
                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Selectors, Radios & Switches</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    
                    {/* Checkbox and Radio */}
                    <div className="space-y-5 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-3">Custom Interactive Checkboxes</span>
                        <div className="space-y-2">
                          <label className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 cursor-pointer select-none">
                            <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#5B5FEF]" />
                            <div>
                              <span className="text-xs font-extrabold text-slate-800 block leading-tight">Interactive Coding Challenge</span>
                              <span className="text-[9px] text-slate-400 font-semibold leading-none">Complete 1 lesson today</span>
                            </div>
                          </label>
                          <label className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 cursor-pointer select-none opacity-60">
                            <input type="checkbox" disabled defaultChecked className="w-5 h-5 accent-[#5B5FEF] cursor-not-allowed" />
                            <div>
                              <span className="text-xs font-extrabold text-slate-800 block leading-tight">Upload 1 Reels Video (Locked)</span>
                              <span className="text-[9px] text-slate-400 font-semibold leading-none">Requires levels 10 or higher</span>
                            </div>
                          </label>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-3">Custom Interactive Radios</span>
                        <div className="grid grid-cols-2 gap-3">
                          <label className="flex items-center gap-2.5 bg-white p-3 rounded-2xl border border-slate-100 cursor-pointer select-none">
                            <input type="radio" name="kids-age" defaultChecked className="w-4.5 h-4.5 accent-[#5B5FEF]" />
                            <span className="text-xs font-bold text-slate-700">6-10 Years</span>
                          </label>
                          <label className="flex items-center gap-2.5 bg-white p-3 rounded-2xl border border-slate-100 cursor-pointer select-none">
                            <input type="radio" name="kids-age" className="w-4.5 h-4.5 accent-[#5B5FEF]" />
                            <span className="text-xs font-bold text-slate-700">11-16 Years</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Switch and Select Selector */}
                    <div className="space-y-5 bg-slate-50/50 p-5 rounded-3xl border border-slate-100 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-3">Symmetric Toggle Switch</span>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-100">
                            <div>
                              <span className="text-xs font-extrabold text-slate-800 block leading-tight">Parental Controls Access</span>
                              <span className="text-[9px] text-slate-400 font-semibold">Enable extra screening filters</span>
                            </div>
                            <button 
                              onClick={() => setSwitchVal(!switchVal)}
                              className={`w-11 h-6 rounded-full p-1 transition-all ${switchVal ? 'bg-emerald-500' : 'bg-slate-200'}`}
                            >
                              <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-all ${switchVal ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-2">Dropdown Selector (Standard Select)</span>
                        <select className="w-full bg-white border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-bold p-3.5 rounded-2xl outline-none transition-all">
                          <option>Select age bracket...</option>
                          <option>Tinkers (6 - 9 years)</option>
                          <option>Makers (10 - 12 years)</option>
                          <option>Creators (13 - 16 years)</option>
                        </select>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 6: CARDS & VISUAL INDICATORS */}
            {activeTab === 'visual-elements' && (
              <motion.div
                key="visual-elements"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Visual Indicators Hub */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div className="flex items-center gap-2">
                    <Layers size={18} className="text-[#5B5FEF]" />
                    <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Cards & Visual Indicators</h2>
                  </div>

                  {/* Badges, Tags & Chips */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Tags and Chips */}
                    <div className="space-y-4 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Tags & Chips Showcase</h4>
                      
                      <div className="space-y-3">
                        <div>
                          <span className="text-[9px] text-slate-400 font-black uppercase block mb-1.5">Actionable Chips</span>
                          <div className="flex flex-wrap gap-1.5">
                            {["#Dance", "#Science", "#Crafts", "#Gaming"].map((tag, idx) => (
                              <button key={idx} className="bg-white border border-slate-200 hover:border-[#5B5FEF] text-[10px] font-black text-slate-700 hover:text-[#5B5FEF] px-3 py-1.5 rounded-xl transition-all cursor-pointer">
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-400 font-black uppercase block mb-1.5">Status Pill Badges</span>
                          <div className="flex flex-wrap gap-2">
                            <span className="bg-indigo-50 text-[#5B5FEF] text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-indigo-100">Active Task</span>
                            <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-emerald-100">Completed</span>
                            <span className="bg-amber-50 text-amber-600 text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-amber-100">Pending</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Gamified Badges Matrix */}
                    <div className="space-y-4 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Achievement Badges</h4>
                      <div className="flex flex-col gap-2">
                        {badges.slice(0, 3).map((b, idx) => (
                          <div key={idx} className={`p-2.5 rounded-2xl border flex items-center justify-between text-xs font-bold bg-white ${b.style}`}>
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{b.emoji}</span>
                              <div>
                                <span className="block font-black text-slate-800">{b.title}</span>
                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{b.rank} Tier</span>
                              </div>
                            </div>
                            <span className="text-[10px] bg-white/80 px-2 py-0.5 rounded-lg border border-inherit">{b.points}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Avatars Grid */}
                  <div className="p-5 bg-slate-50/50 rounded-3xl border border-slate-100 space-y-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Avatars Sizes & States</span>
                    <div className="flex items-end gap-6 flex-wrap">
                      <div className="text-center space-y-1">
                        <div className="relative inline-block">
                          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" className="w-8 h-8 rounded-full object-cover border border-white shadow-sm" />
                          <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-white" />
                        </div>
                        <span className="text-[9px] font-bold text-slate-400 block">SM (32px)</span>
                      </div>

                      <div className="text-center space-y-1">
                        <div className="relative inline-block">
                          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md" />
                          <span className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-full p-0.5 text-[8px] font-black">🔥</span>
                        </div>
                        <span className="text-[9px] font-bold text-slate-400 block">MD (48px)</span>
                      </div>

                      <div className="text-center space-y-1">
                        <div className="relative inline-block">
                          <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80" className="w-16 h-16 rounded-[24px] object-cover border-2 border-[#5B5FEF] shadow-lg" />
                          <span className="absolute -bottom-1 -right-1 bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-900 border-2 border-white rounded-full px-1.5 py-0.5 text-[8px] font-black">Lvl 12</span>
                        </div>
                        <span className="text-[9px] font-bold text-slate-400 block">LG (64px)</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Shell Bento */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Bento Card Shell Structure</span>
                    <div className="bg-[#5B5FEF]/5 border border-[#5B5FEF]/10 rounded-[32px] p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div className="space-y-2 text-center sm:text-left">
                        <span className="text-[9px] bg-[#5B5FEF] text-white px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">Premium Bento</span>
                        <h3 className="text-base font-black text-slate-900 leading-tight">Master Creative Coding Challenge</h3>
                        <p className="text-xs text-slate-500 leading-relaxed max-w-md">Learn coding rules using physical dance moves! Unlock active achievements with friends.</p>
                      </div>
                      <div className="w-20 h-20 bg-gradient-to-tr from-[#5B5FEF] to-[#FF2E93] rounded-3xl flex items-center justify-center text-3xl shadow-lg shadow-indigo-500/20 shrink-0">
                        👾
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 7: FEEDBACK & MODALS */}
            {activeTab === 'feedback-states' && (
              <motion.div
                key="feedback-states"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Info size={18} className="text-[#5B5FEF]" />
                      <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Feedback, Progress & Modals</h2>
                    </div>
                    <span className="text-[10px] bg-red-500/10 text-red-600 px-2.5 py-1 rounded-full font-black uppercase">
                      Interactive Demos
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Progress & Loading */}
                    <div className="space-y-5 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Progress & Loading</h4>
                      
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-black text-slate-700">
                            <span>Interactive XP Progress Bar</span>
                            <span>{progressVal}/100 XP</span>
                          </div>
                          <div className="h-3 bg-slate-200 rounded-full overflow-hidden cursor-pointer" onClick={() => setProgressVal(prev => prev >= 100 ? 20 : prev + 15)}>
                            <div className="h-full bg-gradient-to-r from-[#5B5FEF] to-pink-500 rounded-full transition-all duration-300" style={{ width: `${progressVal}%` }} />
                          </div>
                          <p className="text-[9px] text-slate-400 font-semibold">Click bar to increase progress value!</p>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-400 font-black uppercase block mb-1.5">Platform Loading States</span>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-100 text-xs text-slate-500 font-bold shadow-3xs">
                              <RefreshCw size={12} className="animate-spin text-[#5B5FEF]" />
                              <span>Loading videos...</span>
                            </div>
                            <div className="w-6 h-6 border-4 border-slate-200 border-t-[#5B5FEF] rounded-full animate-spin" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Alerts and Tooltips */}
                    <div className="space-y-4 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Alert Banners & Tooltips</h4>
                      
                      <div className="space-y-3">
                        {/* Alerts */}
                        <div className="bg-indigo-50 border border-indigo-100/50 rounded-2xl p-3 flex items-start gap-2.5 text-xs text-indigo-950 font-semibold">
                          <Info size={16} className="text-[#5B5FEF] shrink-0 mt-0.5" />
                          <span>Check out the Sunrise Dance challenge with your friends to unlock double XP!</span>
                        </div>

                        {/* Tooltip Demonstration */}
                        <div className="relative inline-block mt-2">
                          <button 
                            onMouseEnter={() => setActiveTooltip('star')}
                            onMouseLeave={() => setActiveTooltip(null)}
                            className="bg-amber-500 hover:bg-amber-600 text-white font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                          >
                            Hover for Star Tip ⭐️
                          </button>
                          
                          {activeTooltip === 'star' && (
                            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap z-30">
                              Earn Stars to buy Roblox coupons! 🎁
                              <div className="w-2.5 h-2.5 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 transform -translate-x-1/2" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Modals trigger */}
                  <div className="p-5 bg-slate-50/50 border border-slate-100 rounded-3xl mt-4 text-center space-y-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">8. Interactive Modal Simulation</span>
                    <button 
                      onClick={() => setDemoModalOpen(true)}
                      className="bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-xs px-6 py-3 rounded-2xl shadow-lg active:scale-95 transition-all cursor-pointer"
                    >
                      Trigger Demo Modal View 🚀
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 8: ICONS & MOTION */}
            {activeTab === 'icons-animations' && (
              <motion.div
                key="icons-animations"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Icons Matrix */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles size={18} className="text-[#5B5FEF]" />
                      <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">Custom Icon Matrix</h2>
                    </div>
                    <span className="text-[10px] bg-indigo-50/10 text-[#5B5FEF] px-2.5 py-1 rounded-full font-black uppercase">
                      SVG Lucide Icons
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-400 font-semibold leading-normal">
                    Core custom curated SVG indicators from lucide library mapped to ensure zero visual gaps.
                  </p>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3 pt-2">
                    {[
                      { icon: Home, label: "Home" },
                      { icon: Trophy, label: "Challenges" },
                      { icon: Plus, label: "Create" },
                      { icon: Video, label: "Reels" },
                      { icon: Sparkles, label: "Rewards" },
                      { icon: Award, label: "Leaderboard" },
                      { icon: User, label: "Profile" },
                      { icon: Settings, label: "Settings" },
                      { icon: Bell, label: "Notification" },
                      { icon: Search, label: "Search" },
                      { icon: Share2, label: "Share" },
                      { icon: Bookmark, label: "Save" },
                      { icon: MessageSquare, label: "Comment" },
                      { icon: Heart, label: "Like" },
                      { icon: Upload, label: "Upload" },
                      { icon: Download, label: "Download" },
                      { icon: Camera, label: "Camera" },
                      { icon: Play, label: "Play" },
                      { icon: Gift, label: "Gift" },
                      { icon: Sliders, label: "Level" },
                      { icon: Flame, label: "Streak" },
                      { icon: Users, label: "Friends" },
                      { icon: School, label: "School" },
                      { icon: HelpCircle, label: "Community" },
                      { icon: Shield, label: "Parent Zone" }
                    ].map((ic, idx) => {
                      const IconComp = ic.icon;
                      return (
                        <div 
                          key={idx}
                          onClick={() => triggerCopy(`<${ic.label} size={18} />`, ic.label)}
                          className="bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-2xl p-3.5 text-center cursor-pointer transition-all active:scale-95 flex flex-col items-center justify-center gap-2"
                        >
                          <IconComp size={18} className="text-[#5B5FEF]" />
                          <span className="text-[9px] font-bold text-slate-500 truncate w-full">{ic.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Motion Playful Animations */}
                <div className="bg-white rounded-[32px] p-6 border border-slate-200/60 shadow-xs space-y-4">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Interactive Playful Motion States</h3>
                  <p className="text-[11px] text-slate-400 font-semibold mt-1">Simulate interactive responsive state transitions on hover and touch events.</p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                    {animationsList.map((an) => (
                      <motion.div
                        key={an.id}
                        whileHover={an.hover}
                        whileTap={an.tap}
                        animate={animationTrigger === an.id ? an.animate : {}}
                        transition={an.transition || { type: "spring", stiffness: 400, damping: 15 }}
                        onClick={() => {
                          setAnimationTrigger(an.id);
                          if (an.id !== 'pulse') setTimeout(() => setAnimationTrigger('none'), 1000);
                        }}
                        className="p-5 rounded-2xl border-2 border-dashed border-indigo-200/60 bg-indigo-50/30 text-center text-xs font-black text-[#5B5FEF] cursor-pointer select-none"
                      >
                        {an.label}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      {/* Copy notification confirmation toast overlay */}
      {copiedText && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white text-xs font-black px-4 py-3 rounded-2xl shadow-xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle size={14} className="text-emerald-400" />
          <span>Copied: {copiedText}!</span>
        </div>
      )}

      {/* MODAL SIMULATION OVERLAY */}
      {demoModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md p-6 space-y-5 animate-in zoom-in-95 duration-200 shadow-2xl relative border border-slate-100">
            <div className="text-center space-y-2">
              <span className="text-4xl">🏆</span>
              <h3 className="text-xl font-extrabold text-slate-900">Demo Dialog Modal</h3>
              <p className="text-xs text-slate-500 font-medium">This is a secure playground-compliant dialog modal featuring deep backdrop blurs and rounded corners.</p>
            </div>

            <div className="bg-indigo-50/60 p-4 rounded-2xl text-[11px] text-indigo-950 font-semibold leading-relaxed">
              🎉 Interactive details can be customized cleanly to handle daily streak claim alerts or premium parent lock screens!
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setDemoModalOpen(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs py-3 rounded-xl transition-all cursor-pointer"
              >
                Close Preview
              </button>
              <button 
                onClick={() => {
                  setDemoModalOpen(false);
                  triggerCopy("Symmetric Modal Close", "Action Close");
                }}
                className="flex-1 bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Confirm Claim ⭐️
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
