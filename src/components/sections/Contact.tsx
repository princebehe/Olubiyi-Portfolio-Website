import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Contact() {
  const [settings, setSettings] = useState<any>({
    contactTagline: 'Contact',
    contactHeadline: "Let's Work Together",
    contactDescription: "Have a project in mind or need help with an ongoing one? I'm currently available for freelance work. Let's discuss your goals and how I can help you achieve them."
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'general'), (docSnap) => {
      if (docSnap.exists()) {
        try {
          const parsed = JSON.parse(docSnap.data().value);
          setSettings((prev: any) => ({ ...prev, ...parsed }));
        } catch (e) {
          // ignore parsing error
        }
      }
    });
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccess(false);

    const name = (document.getElementById('name') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const message = (document.getElementById('message') as HTMLTextAreaElement).value;

    try {
      const response = await fetch("https://formsubmit.co/ajax/ennybehe@gmail.com", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            message,
            _subject: "New Contact Form Submission from Portfolio"
        })
      });
      
      if (response.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSuccess(false), 8000);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#00BFFF] text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-black/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-white font-bold uppercase tracking-[0.2em] mb-4 text-xs block">
              {settings.contactTagline || 'Contact'}
            </span>
            <h2 className="text-5xl font-black mb-6 tracking-tight">
              {settings.contactHeadline || "Let's"} <span className="text-sky-200">{settings.contactHeadlineHighlight || "Work Together"}</span>
            </h2>
            <p className="text-sky-100 text-lg mb-10 max-w-lg leading-relaxed font-medium whitespace-pre-line">
              {settings.contactDescription || "Have a project in mind or need help with an ongoing one? I'm currently available for freelance work. Let's discuss your goals and how I can help you achieve them."}
            </p>

            <div className="space-y-6">
              <a href="mailto:ennybehe@gmail.com" className="flex items-center gap-4 text-sky-100 hover:text-white transition-colors group p-4 bg-black/10 rounded-2xl hover:bg-black/20">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white text-white group-hover:text-[#00BFFF] transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-sky-200 font-bold uppercase tracking-widest">Email Me</div>
                  <div className="text-lg font-bold">ennybehe@gmail.com</div>
                </div>
              </a>
              <a href="https://wa.me/2349032361058" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-sky-100 hover:text-white transition-colors group p-4 bg-black/10 rounded-2xl hover:bg-black/20">
                 <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white text-white group-hover:text-[#00BFFF] transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-sky-200 font-bold uppercase tracking-widest">Call / WhatsApp</div>
                  <div className="text-lg font-bold">+234 90 3236 1058</div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 shadow-2xl text-slate-800"
          >
            <AnimatePresence>
              {success && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-4 text-green-800"
                >
                  <CheckCircle2 className="shrink-0 mt-0.5 text-green-600" />
                  <p className="font-medium text-sm leading-relaxed">
                    Thanks for dropping us a message. We will contact you if needed. Cheers!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent outline-none transition-all font-medium"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent outline-none transition-all font-medium"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">Message</label>
                <textarea 
                  id="message" 
                  required
                  rows={4}
                  className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent outline-none transition-all resize-none font-medium"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && <Send size={18} />}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
