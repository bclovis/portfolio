import React, { useState } from 'react';
import { SectionModal } from './SectionModal';
import { Music, Car, Rocket, FileText, Folder, GraduationCap } from 'lucide-react';

export type SectionType = 'about' | 'skills' | 'experience' | 'projects' | 'education' | 'contact' | null;

export const InteractiveDesk = () => {
  const [activeSection, setActiveSection] = useState<SectionType>(null);
  const hotspots = [
    {
      id: 'skills',
      label: 'Ordinateur (Data & Code)',
      icon: <FileText className="w-5 h-5 md:w-6 md:h-6 text-brand-gold" />,
      position: { left: '50%', top: '30%' },
    },
    {
      id: 'experience',
      label: 'Expériences Professionnelles',
      icon: <Rocket className="w-5 h-5 md:w-6 md:h-6 text-brand-gold" />,
      position: { left: '25%', top: '65%' },
    },
    {
      id: 'projects',
      label: 'Projets Personnels',
      icon: <Folder className="w-5 h-5 md:w-6 md:h-6 text-brand-gold" />,
      position: { left: '60%', top: '75%' },
    },
    {
      id: 'education',
      label: 'Formation',
      icon: <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-brand-gold" />,
      position: { left: '88%', top: '75%' },
    },
    {
      id: 'about',
      label: 'Ma Philosophie',
      icon: <Car className="w-5 h-5 md:w-6 md:h-6 text-brand-gold" />,
      position: { left: '75%', top: '55%' },
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: <Music className="w-5 h-5 md:w-6 md:h-6 text-brand-gold" />,
      position: { left: '15%', top: '35%' },
    }
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none font-sans">
      {/* Pixel Art Background Image */}
      <img 
        src="/images/desk.png" 
        alt="Bureau Pixel Art Interactif" 
        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 origin-center ${activeSection ? 'scale-110 blur-sm brightness-[0.25]' : 'scale-100 blur-none brightness-100'} pixelated`}
        style={{ imageRendering: 'pixelated' }}
      />

      {/* Intro Text when idle */}
      {!activeSection && (
        <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none animate-pulse bg-brand-obsidian/90 backdrop-blur-sm border-2 border-brand-gold/40 px-6 md:px-10 py-3 md:py-4 rounded-sm shadow-xl">
          <h1 className="font-serif text-2xl md:text-4xl text-brand-gold mb-2 drop-shadow-[0_0_10px_rgba(204,166,88,0.8)] whitespace-nowrap">
            BETSALEEL CLOVIS
          </h1>
          <p className="font-sans text-[9px] md:text-[11px] tracking-[0.3em] text-brand-sepia uppercase whitespace-nowrap">
            Data Engineer • Point & Click Adventure
          </p>
        </div>
      )}

      {/* Hotspots */}
      {!activeSection && hotspots.map((spot) => (
        <div
          key={spot.id}
          className="absolute group transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 flex flex-col items-center justify-center animate-bounce-slow"
          style={{ left: spot.position.left, top: spot.position.top }}
          onClick={() => setActiveSection(spot.id as SectionType)}
        >
          {/* Glowing pulse behind */}
          <div className="absolute inset-0 bg-brand-gold/40 rounded-full blur-xl scale-[2] group-hover:bg-brand-gold/70 group-hover:scale-[2.5] transition-all duration-300 pointer-events-none"></div>

          {/* Interactive Button */}
          <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full bg-brand-obsidian/95 border-[3px] border-brand-gold/70 flex items-center justify-center shadow-[0_0_20px_rgba(204,166,88,0.6)] group-hover:border-[#cca658] group-hover:bg-black group-hover:scale-110 transition-all duration-200">
             {spot.icon}
          </div>
          
          {/* Tooltip */}
          <div className="absolute top-full mt-4 bg-brand-obsidian border-2 border-brand-gold/60 px-4 py-2 rounded-sm opacity-0 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-2xl pointer-events-none">
             <span className="font-sans text-brand-gold text-xs md:text-sm font-bold uppercase tracking-wider block" style={{ textShadow: '2px 2px 0px rgba(0,0,0,1)' }}>{spot.label}</span>
          </div>
        </div>
      ))}

      {/* Modal Overlay Component */}
      <SectionModal activeSection={activeSection} onClose={() => setActiveSection(null)} />
      
    </div>
  );
};
