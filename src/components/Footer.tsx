import React from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-xs font-bold text-slate-400 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Olubiyi Eniola Enitan I. Built for Performance.
        </div>

        <div className="flex gap-6 items-center">
          <a href="#" className="font-bold text-sm tracking-widest uppercase text-slate-400 hover:text-[#00BFFF] transition-colors">
            Facebook
          </a>
          <a href="#" className="font-bold text-sm tracking-widest uppercase text-slate-400 hover:text-pink-600 transition-colors">
            Instagram
          </a>
          <a href="https://wa.me/2349032361058" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#128C7E] transition-colors shadow-lg shadow-green-200">
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
