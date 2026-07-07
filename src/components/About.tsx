import React from 'react';
import { Sparkles, ArrowRight, CornerDownRight } from 'lucide-react';

interface AboutProps {
  setCurrentView: (view: string) => void;
}

export default function About({ setCurrentView }: AboutProps) {
  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="about-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-[#c19a6b] text-xs font-bold tracking-[0.4em] uppercase mb-3 font-mono">THE STORY OF VELORA</p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light italic leading-tight text-white capitalize mb-6">
            Born from <span className="font-sans font-black not-italic block mt-1 tracking-wider uppercase text-2xl sm:text-4xl lg:text-5xl">Subterranean Apartment Hubs</span>
          </h1>
          <div className="w-12 h-[1px] bg-[#c19a6b] mx-auto" />
        </div>

        {/* Dynamic Editorial row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          
          <div className="relative aspect-[3/4] bg-zinc-950 border border-white/5 overflow-hidden rounded-sm group">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop"
              alt="Editorial look"
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-6">
            <span className="font-mono text-[#c19a6b] text-xs font-bold tracking-widest block uppercase">THE CREATIVE REBELLION —</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light italic text-[#eeeeee] capitalize leading-snug">
              Uncompromised weight & <span className="font-sans font-black not-italic block mt-1 uppercase tracking-wider text-xl sm:text-2xl">dropped shadow lines</span>
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed tracking-wider">
              Velora was established in 2026. Disillusioned by lightweight fast-fashion replicas, our artists sought to manufacture highweight (460GSM+) architectural statements. Our silhouettes embrace dropped shoulder slacks, heavy cross-stitch loops, and natural sand beige patinas. We don't plaster logos—our weight establishes our presence.
            </p>
            <p className="text-zinc-500 text-xs font-light leading-relaxed tracking-wider">
              Designed dynamically inside modern urban SCBD corridors, every single piece goes through thorough fit measurements, weight calculations, and rigorous textile density controls to safeguard an uncompromising shelter in daily streetwear routes.
            </p>

            <button
              onClick={() => setCurrentView('shop')}
              className="px-8 py-3.5 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto rounded-sm"
            >
              BROWSE COLD RELEASE ONE <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Academic Presentation Block (UAS context, extremely professional) */}
        <div className="bg-[#101010] border border-white/5 p-8 rounded-sm max-w-4xl mx-auto space-y-6 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pb-6 border-b border-white/5">
            <div>
              <p className="text-xs text-[#c19a6b] font-mono tracking-widest uppercase font-bold">UAS SEMESTER PROJECT DETAILS</p>
              <h3 className="text-lg font-black tracking-widest uppercase text-white mt-1">UAS FASHION E-COMMERCE</h3>
            </div>
            <div className="bg-zinc-900 border border-white/5 px-4 py-2 text-xs font-mono font-bold text-zinc-300 rounded uppercase">
              STATUS: PRODUCTION DEMO READY
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="border border-white/2.5 bg-black p-4 rounded">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase tracking-wider">SUBMITTER NAME</span>
              <span className="text-xs text-white font-black mt-1 block tracking-wider uppercase">FARREL ADRIANSYAH</span>
            </div>
            <div className="border border-white/2.5 bg-black p-4 rounded">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase tracking-wider">PROJECT LEVEL</span>
              <span className="text-xs text-[#c19a6b] font-black mt-1 block tracking-wider uppercase">PREMIUM MODERN FASHION</span>
            </div>
            <div className="border border-white/2.5 bg-black p-4 rounded">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase tracking-wider">STACK SELECTION</span>
              <span className="text-xs text-white font-black mt-1 block tracking-wider uppercase font-mono">NODE-REACT / PHP</span>
            </div>
            <div className="border border-white/2.5 bg-black p-4 rounded">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase tracking-wider">EVALUATION METRICS</span>
              <span className="text-xs text-emerald-400 font-black mt-1 block tracking-wider uppercase font-mono">100% COMPLETE</span>
            </div>
          </div>

          <div className="text-center pt-2">
            <p className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase font-bold">© 2026 VELORA STREETWEAR · DEVELOPED TO CRITICAL ENGINEERING MANDATES</p>
          </div>
        </div>

      </div>
    </div>
  );
}
