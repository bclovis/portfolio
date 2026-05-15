import React from 'react';
import { FolderGit2 } from 'lucide-react';

const projects = [
  {
    title: "Plateforme de gestion de portefeuilles financiers en temps réel",
    date: "janv. 2025 – avr. 2025",
    description: "Développement d'une plateforme en temps réel pour la gestion des portefeuilles financiers, utilisant Scala et Akka pour traiter des flux de données. L’application garantit la sécurité des données (BCrypt, PreparedStatement) et permet l'achat/vente d'actifs via l’API Yahoo (API REST), avec PostgreSQL pour la persistance.\n\nCompétences en gestion des flux, développement logiciel et déploiement cloud avec Docker.",
    skills: ["Scala", "Akka", "PostgreSQL", "Docker", "API REST", "BCrypt"]
  },
  {
    title: "Plateforme d’anonymisation des données personnelles (RGPD)",
    date: "janv. 2025 – avr. 2025",
    description: "Développement d'une plateforme conforme au RGPD pour l'anonymisation des données personnelles : répertoire des solutions possibles et benchmark d'évaluation.\n\nCréation d'une preuve de concept (POC) : démonstration du processus d'anonymisation et définition de critères d'évaluation (sécurité, scalabilité, qualité).",
    skills: ["Python", "Django", "Sécurité", "RGPD", "Benchmark"]
  },
  {
    title: "Projet Plateforme Web JEE",
    date: "nov. 2024 – déc. 2024",
    description: "Développement d'une plateforme web type ENT pour la gestion des étudiants, enseignants et administrateurs, avec des espaces et fonctionnalités dédiés pour chaque rôle. Réalisée en Java avec Spring Boot, Hibernate, MySQL et Apache Tomcat.",
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL", "Tomcat", "JEE"]
  },
  {
    title: "Projet Logiciel Java",
    date: "mars 2024 – mai 2024",
    description: "Développement en Java d'un logiciel de gestion de bibliothèque avec base de données et API BNF. Fonctionnalités CRUD via JavaFX, en méthodologie Agile.",
    skills: ["Java", "JavaFX", "XML", "API BNF", "Agile", "Scenebuilder"]
  },
  {
    title: "Projet Développement Web",
    date: "févr. 2024 – mars 2024",
    description: "Création d'un site de catalogue de pièces aéronautiques utilisant HTML, CSS, JavaScript, PHP et SQL.",
    skills: ["PHP", "HTML", "CSS", "JavaScript", "SQL"]
  },
  {
    title: "TIPE",
    date: "janv. 2022 – juil. 2023",
    description: "Étude sur les effets des conditions météorologiques et de la composition du milieu sur les capteurs à ultrasons.",
    skills: ["Python", "Physique des ondes", "Capteurs"]
  }
];

export const ProjectsContent = () => {
  return (
    <div className="relative">
      <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-16">
        Projets <span className="italic font-light text-brand-sepia">Personnels.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="flex flex-col p-8 bg-brand-obsidian/60 border border-brand-charcoal hover:border-brand-mahogany/50 transition-all duration-500 group">
            <div className="flex justify-between items-start mb-4 gap-4">
              <h3 className="font-serif text-xl text-brand-gold group-hover:text-[#e5c57a] transition-colors leading-tight">{project.title}</h3>
            </div>
            <p className="font-sans text-xs text-brand-sepia/40 italic tracking-widest mb-4">{project.date}</p>
            <div className="text-brand-sepia/70 font-light leading-relaxed whitespace-pre-wrap mb-6 flex-1">
              {project.description}
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-brand-charcoal/30">
              {project.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 border border-brand-charcoal/50 text-brand-sepia/60 text-[10px] tracking-wider uppercase">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
