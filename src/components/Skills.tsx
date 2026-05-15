const skills = [
  { category: "Data & Cloud", tools: ["Python", "Scala", "Apache Spark", "Airflow", "Hadoop", "Docker", "Kubernetes", "SSIS"] },
  { category: "Backend", tools: ["Java", "Spring Boot", "PHP", "Symfony", "C++", "API REST"] },
  { category: "Databases", tools: ["PostgreSQL", "NoSQL", "MongoDB", "Cassandra", "SQL Server"] },
  { category: "Data Science", tools: ["Pandas", "NumPy", "Machine Learning", "IA", "R"] },
  { category: "Langues", tools: ["Français (Bilingue)", "Anglais (Pro)", "Espagnol", "Tamoul"] },
];

export const SkillsContent = () => {
  return (
    <div className="relative">
      <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-16">
        La <span className="italic font-light text-brand-sepia">Mécanique.</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        {skills.map((skillGroup, i) => (
          <div key={i} className="border-t border-brand-mahogany/40 pt-6">
            <h3 className="font-serif text-2xl text-brand-sepia mb-6">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-3">
              {skillGroup.tools.map((tool, j) => (
                <span key={j} className="px-4 py-2 border border-brand-charcoal bg-black/50 text-brand-sepia/80 text-xs md:text-sm tracking-[0.1em] uppercase hover:border-brand-gold hover:text-brand-gold transition-colors duration-300 cursor-default shadow-sm backdrop-blur-sm">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
