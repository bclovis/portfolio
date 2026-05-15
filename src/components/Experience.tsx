import { Rocket, Zap, Database } from 'lucide-react';

const experiences = [
  {
    role: "Data Engineer (Alternance)",
    company: "Cyllene",
    location: "Paris",
    date: "Sept 2025 – Aujourd'hui",
    icon: <Database className="w-5 h-5 text-brand-obsidian" />,
    description: "Développement et optimisation de pipelines de données complexes. Traitement massif et structuration via Python, Apache Spark, Airflow, Hadoop et SSIS."
  },
  {
    role: "Concepteur Développeur",
    company: "Enedis",
    location: "Courbevoie",
    date: "Avr 2025 – Août 2025",
    icon: <Zap className="w-5 h-5 text-brand-obsidian" />,
    description: "Conception architecturale et développement backend (Symfony/PHP). Gestion d'environnements conteneurisés sous Docker et intégration DevOps."
  },
  {
    role: "Chercheur NASA Artemis",
    company: "Florida Institute of Technology",
    location: "Floride",
    date: "Juin 2024 – Août 2024",
    icon: <Rocket className="w-5 h-5 text-brand-obsidian" />,
    description: "Développement d'algorithmes C++/Python pour l'Astrobee de l'ISS. Vision par ordinateur et puissants pipelines hybrides de données (CSV)."
  }
];

export const ExperienceContent = () => {
  return (
    <div className="relative">
      <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-16">
        Le <span className="italic font-light text-brand-sepia">Voyage.</span>
      </h2>

      <div className="flex flex-col gap-12">
        {experiences.map((exp, index) => (
          <div key={index} className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start group">
            {/* Timeline icon & line */}
            <div className="hidden md:flex flex-col items-center mt-2">
              <div className="w-12 h-12 rounded-full bg-brand-gold border-[3px] border-brand-charcoal flex items-center justify-center z-10 shadow-[0_0_15px_rgba(204,166,88,0.2)] group-hover:scale-110 transition-transform">
                {exp.icon}
              </div>
              {index !== experiences.length - 1 && (
                <div className="w-[1px] h-full min-h-[100px] bg-gradient-to-b from-brand-gold/50 to-transparent mt-2"></div>
              )}
            </div>

            {/* Card */}
            <div className="flex-1 p-8 bg-brand-obsidian/60 border border-brand-charcoal hover:border-brand-mahogany/50 transition-all duration-500">
              <div className="flex flex-col xl:flex-row xl:justify-between xl:items-start mb-4 gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-brand-gold group-hover:text-[#e5c57a] transition-colors mb-1">{exp.role}</h3>
                  <h4 className="font-sans text-sm text-brand-sepia uppercase tracking-[0.1em]">{exp.company} <span className="opacity-40">| {exp.location}</span></h4>
                </div>
                <p className="font-sans text-xs text-brand-sepia/40 italic tracking-widest whitespace-nowrap pt-1">{exp.date}</p>
              </div>
              <p className="text-brand-sepia/70 font-light leading-relaxed">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
