import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import type { SectionType } from './InteractiveDesk';

// Placeholders for content blocks (we will inject the real content next)
import { AboutContent } from './About';
import { SkillsContent } from './Skills';
import { ExperienceContent } from './Experience';
import { ContactContent } from './Contact';
import { ProjectsContent } from './Projects';
import { EducationContent } from './Education';

interface ModalProps {
  activeSection: SectionType;
  onClose: () => void;
}

export const SectionModal: React.FC<ModalProps> = ({ activeSection, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSection && modalRef.current) {
      gsap.fromTo(modalRef.current,
        { opacity: 0, scale: 0.95, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, [activeSection]);

  if (!activeSection) return null;

  const renderContent = () => {
    switch (activeSection) {
      case 'about': return <AboutContent />;
      case 'skills': return <SkillsContent />;
      case 'experience': return <ExperienceContent />;
      case 'projects': return <ProjectsContent />;
      case 'education': return <EducationContent />;
      case 'contact': return <ContactContent />;
      default: return null;
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-24 pointer-events-auto">
      {/* Close by clicking backdrop */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      
      {/* High-fashion Modal Box */}
      <div 
        ref={modalRef}
        className="relative w-full max-w-6xl max-h-[85vh] bg-[#0a0a0a]/95 backdrop-blur-2xl border border-brand-mahogany/30 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col pointer-events-auto"
      >
        {/* Header Ribbon */}
        <div className="flex justify-between items-center p-6 border-b border-brand-charcoal/50">
          <div className="flex-1 flex justify-center pt-2">
			{/* Very elegant thin line */}
            <div className="w-16 h-[1px] bg-brand-gold/60"></div>
          </div>
          <button 
            onClick={onClose}
            className="absolute right-6 text-brand-sepia/50 hover:text-brand-gold hover:rotate-90 transition-all duration-500"
            aria-label="Fermer"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="overflow-y-auto flex-1 p-6 md:p-12 lg:p-16 scrollbar-thin scrollbar-thumb-brand-charcoal scrollbar-track-transparent">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
