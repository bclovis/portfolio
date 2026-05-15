import React from 'react';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    school: "CY Tech",
    degree: "Diplôme d'ingénieur, Génie informatique option Cloud Computing",
    date: "2023 – 2026",
  },
  {
    school: "Lycée Jeanne d'Albret",
    degree: "Classes préparatoires aux grandes écoles (CPGE), MPSI/PSI",
    date: "2022 – 2023",
  },
  {
    school: "Lycée Chaptal",
    degree: "Classes préparatoires aux grandes écoles (CPGE), MPSI",
    date: "2021 – 2022",
  },
  {
    school: "Lycée Joliot Curie",
    degree: "Baccalauréat Scientifique, Spécialités Mathématiques et Physique-Chimie avec option Maths expertes",
    date: "Sept. 2018 – Juil. 2021",
    honors: "Mention Très bien"
  }
];

export const EducationContent = () => {
  return (
    <div className="relative">
      <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-16">
        La <span className="italic font-light text-brand-sepia">Formation.</span>
      </h2>

      <div className="flex flex-col gap-8">
        {education.map((edu, index) => (
          <div key={index} className="relative flex flex-col md:flex-row gap-6 md:gap-8 items-start group">
            <div className="hidden md:flex flex-col items-center mt-2">
              <div className="w-12 h-12 rounded-full bg-brand-obsidian border border-brand-charcoal flex items-center justify-center z-10 group-hover:border-brand-gold transition-colors">
                <GraduationCap className="w-5 h-5 text-brand-sepia/50 group-hover:text-brand-gold transition-colors" />
              </div>
              {index !== education.length - 1 && (
                <div className="w-[1px] h-full min-h-[50px] bg-brand-charcoal mt-2 group-hover:bg-brand-mahogany/50 transition-colors"></div>
              )}
            </div>

            <div className="flex-1 pb-8 md:pb-0">
              <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center mb-2 gap-2">
                <h3 className="font-serif text-2xl text-brand-gold group-hover:text-[#e5c57a] transition-colors">{edu.school}</h3>
                <p className="font-sans text-xs text-brand-sepia/40 italic tracking-widest whitespace-nowrap">{edu.date}</p>
              </div>
              <p className="text-brand-sepia/80 font-light leading-relaxed">
                {edu.degree}
              </p>
              {edu.honors && (
                <p className="text-brand-gold/80 text-sm mt-2 font-light italic">
                  {edu.honors}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
