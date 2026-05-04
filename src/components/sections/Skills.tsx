import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Code2, PenTool, Layout, Smartphone, Database, Globe } from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const skills = [
  { name: 'Web Development', icon: Globe, level: 95 },
  { name: 'UI/UX Design', icon: Layout, level: 90 },
  { name: 'Graphic Design', icon: PenTool, level: 85 },
  { name: 'Web Applications', icon: Code2, level: 90 },
  { name: 'Responsive Design', icon: Smartphone, level: 98 },
  { name: 'Backend/Database', icon: Database, level: 80 },
];

export default function Skills() {
  const [settings, setSettings] = useState<any>({
    skillsTagline: 'Capabilities',
    skillsHeadline1: 'Technical',
    skillsHeadlineHighlight: 'Arsenal',
    skillsDescription: 'A versatile set of skills to handle projects from concept to deployment.'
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
    <section id="skills" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 font-bold uppercase tracking-[0.2em] mb-4 text-xs block">
            {settings.skillsTagline || 'Capabilities'}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            {settings.skillsHeadline1 || 'Technical'} <span className="text-[#00BFFF]">{settings.skillsHeadlineHighlight || 'Arsenal'}</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-medium whitespace-pre-line">
            {settings.skillsDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-white shadow-sm text-slate-800 rounded-2xl group-hover:text-[#00BFFF] transition-colors">
                    <skill.icon size={28} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xl tracking-tight">{skill.name}</h3>
                </div>
                <span className="font-bold text-[#00BFFF] text-xl">{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-[#00BFFF] h-3 rounded-full relative" 
                  style={{ width: `${skill.level}%` }}
                >
                  <div className="absolute inset-0 bg-white/20"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
