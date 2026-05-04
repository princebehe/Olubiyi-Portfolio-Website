import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function About() {
  const [settings, setSettings] = useState<any>({
    aboutTagline: 'Who I Am',
    aboutHeadline1: 'Building Digital Experiences That',
    aboutHeadlineHighlight: 'Deliver Results',
    aboutText1: "I specialize in bridging the gap between design and engineering. As a Professional Web Developer and Graphic Designer, my focus is always on delivering value to clients. I don't just build websites; I build digital solutions that convert visitors into paying customers and elevate your brand's presence.",
    aboutText2: "Whether you are a small business looking to establish a footprint or an enterprise needing a complex web application, I bring a unique blend of creative design thinking and robust technical execution to the table."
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
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-50 rounded-3xl p-10 md:p-16 border border-slate-100 shadow-sm mx-auto max-w-4xl text-center"
        >
          <span className="text-red-600 font-bold uppercase tracking-[0.2em] mb-4 text-xs block">
            {settings.aboutTagline || 'Who I Am'}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-8">
            {settings.aboutHeadline1 || 'Building Digital Experiences That'} <span className="text-[#00BFFF]">{settings.aboutHeadlineHighlight || 'Deliver Results'}</span>
          </h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed mb-6 whitespace-pre-line">
            {settings.aboutText1}
          </p>
          {settings.aboutText2 && (
            <p className="text-lg text-slate-600 font-medium leading-relaxed whitespace-pre-line">
              {settings.aboutText2}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
