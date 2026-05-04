import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  link?: string;
}

export default function Portfolio({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Works');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [scale, setScale] = useState(1);

  // Placeholder projects if none are provided
  const displayProjects = projects.length > 0 ? projects : [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with dynamic inventory management and seamless checkout experience.',
      imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
      category: 'Web App',
    },
    {
      id: '2',
      title: 'Corporate Branding identity',
      description: 'Complete branding package including logo, typography, and marketing materials for a fintech startup.',
      imageUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000',
      category: 'Branding',
    },
    {
      id: '3',
      title: 'Restaurant Landing Page',
      description: 'A modern, conversion-optimized landing page designed to significantly increase table reservations.',
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
      category: 'Web Design',
    }
  ];

  const categories = useMemo(() => {
    const cats = new Set(displayProjects.map(p => p.category));
    return ['All Works', ...Array.from(cats)];
  }, [displayProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Works') return displayProjects;
    return displayProjects.filter(p => p.category === selectedCategory);
  }, [displayProjects, selectedCategory]);

  return (
    <section id="portfolio" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 font-bold uppercase tracking-[0.2em] mb-4 text-xs block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-6">
            Selected <span className="text-[#00BFFF]">Works</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 font-medium mb-10">
            A showcase of my recent design and development projects.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-bold text-sm tracking-widest uppercase transition-all ${
                  selectedCategory === category
                    ? 'bg-[#00BFFF] text-white shadow-lg shadow-sky-200'
                    : 'bg-white text-slate-500 border-2 border-slate-200 hover:border-[#00BFFF] hover:text-[#00BFFF]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div 
                className="relative h-64 overflow-hidden bg-slate-100 cursor-pointer"
                onClick={() => setSelectedImage(project.imageUrl)}
              >
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300" />
                {project.link && (
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="w-14 h-14 bg-[#00BFFF] text-white rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100 shadow-lg">
                      <ExternalLink size={24} />
                    </div>
                  </a>
                )}
              </div>
              <div className="p-8">
                <div className="text-xs font-bold tracking-widest uppercase text-[#00BFFF] mb-3">{project.category}</div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{project.title}</h3>
                <p className="text-slate-600 font-medium line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => { setSelectedImage(null); setScale(1); }}
            onWheel={(e) => {
              setScale(prev => Math.min(Math.max(0.5, prev - e.deltaY * 0.002), 4));
            }}
          >
            <div className="absolute top-6 right-6 flex items-center gap-4 z-50" onClick={(e) => e.stopPropagation()}>
              <button 
                className="text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors hidden sm:block"
                onClick={() => setScale(prev => Math.min(prev + 0.25, 4))}
                title="Zoom In"
              >
                <ZoomIn size={24} />
              </button>
              <button 
                className="text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors hidden sm:block"
                onClick={() => setScale(prev => Math.max(prev - 0.25, 0.5))}
                title="Zoom Out"
              >
                <ZoomOut size={24} />
              </button>
              <button 
                className="text-white bg-[#00BFFF]/50 hover:bg-[#00BFFF]/80 p-3 rounded-full transition-colors"
                onClick={() => { setSelectedImage(null); setScale(1); }}
                title="Close"
              >
                <X size={24} />
              </button>
            </div>
            
            <motion.div
               className="relative flex items-center justify-center cursor-move touch-none"
               drag
               dragConstraints={{ top: -500 * scale, bottom: 500 * scale, left: -500 * scale, right: 500 * scale }}
               dragElastic={0.1}
               onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: scale, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300, ...(scale !== 1 ? { duration: 0.1 } : {}) }}
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl select-none pointer-events-none"
                src={selectedImage}
                alt="Enlarged project"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

