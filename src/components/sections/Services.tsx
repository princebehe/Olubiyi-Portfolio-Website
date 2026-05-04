import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Monitor, AppWindow, Palette, Megaphone } from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const defaultServices = [
  {
    title: 'Website Design & Development',
    description: 'Transform your brand with a modern, fast, and responsive website that attracts and retains customers.',
    icon: Monitor,
  },
  {
    title: 'Web App Development',
    description: 'Custom, scalable web applications built with the latest technologies to streamline your business operations.',
    icon: AppWindow,
  },
  {
    title: 'Logo & Branding Design',
    description: 'Stand out from the crowd with memorable logos and cohesive branding materials that tell your story.',
    icon: Palette,
  },
  {
    title: 'Social Media Design',
    description: 'Engaging graphics and layouts tailored for various social media platforms to boost your online presence.',
    icon: Megaphone,
  },
];

export default function Services() {
  const [settings, setSettings] = useState<any>({
    servicesHeadline: 'My Services',
    servicesDescription: 'Comprehensive digital solutions tailored for your business needs.'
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
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {settings.servicesHeadline || 'My Services'}
          </h2>
          <p className="mt-4 text-lg text-gray-600 whitespace-pre-line">
            {settings.servicesDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {defaultServices.map((service, index) => {
            const num = index + 1;
            const title = settings[`service${num}Title`] || service.title;
            const description = settings[`service${num}Description`] || service.description;

            return (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#00BFFF] transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
              <p className="text-slate-400 font-medium leading-relaxed">
                {description}
              </p>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
