export const AboutContent = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-brand-sepia">
      <div className="flex flex-col justify-center">
        <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 leading-tight">
          L'Élégance <br/> <span className="italic text-brand-sepia font-light">de la Donnée.</span>
        </h2>
        <div className="w-16 h-[1px] bg-brand-mahogany mb-8"></div>
        <p className="font-sans text-xl leading-relaxed font-light mb-8">
          Étudiant en cycle ingénieur à CY Tech, je suis passionné par l'architecture des systèmes distribués et le Data Engineering. Je transforme des architectures complexes en expériences fluides et scalables.
        </p>
      </div>
      
      <div className="flex flex-col gap-8 justify-center">
        <div className="p-8 border border-brand-charcoal bg-black/60 hover:border-brand-mahogany/50 transition-colors duration-500">
          <h3 className="font-serif text-xl text-brand-gold mb-4 uppercase tracking-widest">Vision</h3>
          <p className="text-brand-sepia/70 leading-relaxed font-light">
            La data n'est pas qu'une suite de chiffres. C'est le moteur silencieux de l'innovation. Mon but : concevoir des pipelines aussi performants qu'un moteur V8 de Mercedes 300 SL.
          </p>
        </div>
        <div className="p-8 border border-brand-charcoal bg-black/60 hover:border-brand-mahogany/50 transition-colors duration-500">
          <h3 className="font-serif text-xl text-brand-gold mb-4 uppercase tracking-widest">Inspirations</h3>
          <p className="text-brand-sepia/70 leading-relaxed font-light">
            De la chaleur rythmique de la Soul Music 70s à l'audace de l'exploration spatiale de la NASA, je puise ma créativité dans l'élégance intemporelle.
          </p>
        </div>
      </div>
    </div>
  );
};
