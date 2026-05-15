import { Mail, Linkedin } from 'lucide-react';

export const ContactContent = () => {
  return (
    <div className="flex flex-col items-center text-center py-8">
      <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-8">
        Prenons <span className="italic font-light text-brand-sepia">Contact.</span>
      </h2>
      <div className="w-16 h-[1px] bg-brand-mahogany mb-16"></div>

      <div className="flex flex-col md:flex-row gap-8 md:gap-16 w-full justify-center mb-16">
        <a href="mailto:betsaleel.clovis@gmail.com" className="group flex flex-col items-center gap-6 p-8 border border-transparent hover:border-brand-charcoal bg-transparent hover:bg-black/30 rounded-lg transition-all duration-300 w-full md:w-auto">
          <div className="w-20 h-20 rounded-full border border-brand-charcoal bg-black/50 flex items-center justify-center group-hover:border-brand-gold transition-all duration-500 shadow-lg">
            <Mail className="w-8 h-8 text-brand-sepia/80 group-hover:text-brand-gold transition-colors duration-500" />
          </div>
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-brand-sepia/70 group-hover:text-brand-gold transition-colors duration-500">
            Email
          </span>
          <span className="font-sans text-xs tracking-wider text-brand-sepia/50 group-hover:text-brand-gold/80 transition-colors duration-500 lowercase">
            betsaleel.clovis@gmail.com
          </span>
        </a>

        <a href="https://www.linkedin.com/in/betsaleelclovis/" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-6 p-8 border border-transparent hover:border-brand-charcoal bg-transparent hover:bg-black/30 rounded-lg transition-all duration-300 w-full md:w-auto">
          <div className="w-20 h-20 rounded-full border border-brand-charcoal bg-black/50 flex items-center justify-center group-hover:border-brand-gold transition-all duration-500 shadow-lg">
            <Linkedin className="w-8 h-8 text-brand-sepia/80 group-hover:text-brand-gold transition-colors duration-500" />
          </div>
          <span className="font-sans text-sm tracking-[0.2em] uppercase text-brand-sepia/70 group-hover:text-brand-gold transition-colors duration-500">
            LinkedIn
          </span>
        </a>
      </div>

      <p className="font-sans text-xs tracking-widest text-brand-sepia/30 uppercase mt-auto">
        © {new Date().getFullYear()} Betsaleel Clovis. Conçu avec élégance.
      </p>
    </div>
  );
};
