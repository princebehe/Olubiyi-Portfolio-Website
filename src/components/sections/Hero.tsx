import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [settings, setSettings] = useState<any>({
    heroImageUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=1000',
    heroTagline: 'Web Developer & Graphic Designer',
    heroHeadline1: 'Transforming',
    heroHeadlineHighlight: 'Ideas',
    heroHeadline2: 'into Digital Reality.',
    heroDescription: 'Professional & Creative Web Developer & Designer. I build clean, modern, and fully responsive digital experiences that help businesses grow.'
  });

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

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-8"
          >
            <div>
              <span className="text-red-600 font-bold uppercase tracking-[0.2em] mb-4 text-xs block">
                {settings.heroTagline || 'Web Developer & Graphic Designer'}
              </span>
              <h1 className="text-6xl lg:text-7xl font-black leading-none mb-6 text-slate-900">
                {settings.heroHeadline1 || 'Transforming'} <br />
                <span className="text-[#00BFFF]">
                  {settings.heroHeadlineHighlight || 'Ideas'}
                </span><br /> {settings.heroHeadline2 || 'into Digital Reality.'}
              </h1>
              <p className="text-xl text-slate-600 max-w-lg leading-relaxed whitespace-pre-line">
                {settings.heroDescription || 'Professional & Creative Web Developer & Designer. I build clean, modern, and fully responsive digital experiences that help businesses grow.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#portfolio"
                className="px-8 py-4 bg-[#00BFFF] text-white rounded-xl font-bold text-base hover:shadow-lg transition-all"
              >
                View Portfolio
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-xl font-bold text-base hover:bg-slate-50 transition-all"
              >
                Hire Me
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative w-72 h-72 lg:w-96 lg:h-96 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-100 to-purple-50 rounded-full blur-3xl animate-pulse" />
              <img
                src={settings.heroImageUrl || 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=1000'}
                alt="Hero Image"
                className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-2xl"
              />
              
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#00BFFF] text-white rounded-full flex items-center justify-center font-bold text-xl">
                  5+
                </div>
                <div className="text-sm font-medium leading-tight">
                  Years <br/> Experience
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
