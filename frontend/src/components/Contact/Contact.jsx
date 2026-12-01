import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your full name.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject line is required.';
    if (!formData.message.trim()) newErrors.message = 'Please type a brief message.';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
    // Auto reset form after showing success state
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 6000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section 
      id="contact" 
      className="py-20 md:py-28 bg-[#F8FAFC] overflow-hidden scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* LEFT COLUMN: Contact Information */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="space-y-4">
            <span className="text-xs md:text-sm font-black text-[#6D28D9] uppercase tracking-widest bg-violet-50 px-3.5 py-1.5 rounded-full border border-violet-100">
              Contact Us
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight font-display">
              Get in Touch with Our Team
            </h2>
            <p className="text-sm md:text-base text-slate-500 font-semibold leading-relaxed">
              Have questions about platform safety, coaching registration, or school tournaments? Reach out to us, and we'll respond within 24 hours.
            </p>
          </div>

          {/* Contact Details List */}
          <div className="space-y-6">
            {/* PHONE */}
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-xl text-[#6D28D9]">
                📞
              </div>
              <div>
                <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Phone Support</h4>
                <p className="text-sm md:text-base font-black text-slate-800 hover:text-[#6D28D9] transition-colors">
                  +91 98765 43210
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-xl text-[#F43F5E]">
                ✉️
              </div>
              <div>
                <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email Inquiry</h4>
                <p className="text-sm md:text-base font-black text-slate-800 hover:text-[#6D28D9] transition-colors">
                  hello@alfakidz.com
                </p>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-xl text-[#FBBF24]">
                📍
              </div>
              <div>
                <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Headquarters</h4>
                <p className="text-xs md:text-sm font-black text-slate-800 leading-snug">
                  AlfaKidz Headquarters, Bandra Kurla Complex, Mumbai, India
                </p>
              </div>
            </div>

            {/* TIMING */}
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-xl text-emerald-500">
                ⏰
              </div>
              <div>
                <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Working Hours</h4>
                <p className="text-xs md:text-sm font-black text-slate-800 leading-snug">
                  Mon - Sat: 9 AM to 7 PM
                </p>
              </div>
            </div>
          </div>

          {/* Social Icons (custom SVG) */}
          <div className="space-y-3 pt-4">
            <h5 className="text-xs text-slate-400 font-black uppercase tracking-widest">Connect Safely</h5>
            <div className="flex items-center gap-3">
              {[
                { name: 'Instagram', color: 'hover:bg-pink-100 hover:text-pink-600', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
                { name: 'Twitter', color: 'hover:bg-sky-100 hover:text-sky-500', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
                { name: 'YouTube', color: 'hover:bg-rose-100 hover:text-rose-600', path: 'M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' }
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className={`w-10 h-10 rounded-xl bg-white border border-slate-200/60 shadow-xs flex items-center justify-center text-slate-500 transition-all duration-300 ${soc.color}`}
                  aria-label={soc.name}
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d={soc.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Contact Form Glass Card */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="bg-white/70 backdrop-blur-md border border-slate-100/80 p-6 md:p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit} 
                  className="space-y-5"
                >
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-slate-900 font-display">Send a Quick Message</h3>
                    <p className="text-xs text-slate-400 font-semibold">We are always happy to listen & assist you.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div className="space-y-1">
                      <label className="text-xs font-black text-slate-600">Full Name *</label>
                      <input 
                        type="text"
                        name="name"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-white border ${errors.name ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-[#6D28D9]/20'} rounded-2xl px-4 py-3.5 text-xs font-semibold focus:outline-none focus:ring-4`}
                      />
                      {errors.name && <p className="text-[10px] text-rose-500 font-bold">{errors.name}</p>}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1">
                      <label className="text-xs font-black text-slate-600">Email Address *</label>
                      <input 
                        type="email"
                        name="email"
                        placeholder="e.g. rahul@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-white border ${errors.email ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-[#6D28D9]/20'} rounded-2xl px-4 py-3.5 text-xs font-semibold focus:outline-none focus:ring-4`}
                      />
                      {errors.email && <p className="text-[10px] text-rose-500 font-bold">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Input */}
                    <div className="space-y-1">
                      <label className="text-xs font-black text-slate-600">Phone Number *</label>
                      <input 
                        type="text"
                        name="phone"
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full bg-white border ${errors.phone ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-[#6D28D9]/20'} rounded-2xl px-4 py-3.5 text-xs font-semibold focus:outline-none focus:ring-4`}
                      />
                      {errors.phone && <p className="text-[10px] text-rose-500 font-bold">{errors.phone}</p>}
                    </div>

                    {/* Subject Input */}
                    <div className="space-y-1">
                      <label className="text-xs font-black text-slate-600">Subject *</label>
                      <input 
                        type="text"
                        name="subject"
                        placeholder="e.g. Enrollment Inquiry"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full bg-white border ${errors.subject ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-[#6D28D9]/20'} rounded-2xl px-4 py-3.5 text-xs font-semibold focus:outline-none focus:ring-4`}
                      />
                      {errors.subject && <p className="text-[10px] text-rose-500 font-bold">{errors.subject}</p>}
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-600">Message *</label>
                    <textarea 
                      name="message"
                      rows="4"
                      placeholder="Type your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full bg-white border ${errors.message ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-[#6D28D9]/20'} rounded-2xl px-4 py-3.5 text-xs font-semibold focus:outline-none focus:ring-4 resize-none`}
                    />
                    {errors.message && <p className="text-[10px] text-rose-500 font-bold">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#F43F5E] text-white font-black py-4 rounded-2xl shadow-lg shadow-indigo-600/20 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    Submit Message
                  </motion.button>

                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center py-12 space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-4xl shadow-inner border border-emerald-100 animate-bounce">
                    🚀
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-emerald-600 font-display">Message Sent!</h3>
                    <p className="text-sm text-slate-500 font-semibold max-w-sm leading-relaxed">
                      Thank you for contacting AlfaKidz. Our moderation & support representatives in Mumbai will review your inquiry and reach out via email shortly!
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full animate-pulse">
                    Returning to form shortly...
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
