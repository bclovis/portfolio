import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro fade in
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.2 }
      );
      
      // Parallax effect on scroll
      gsap.to(textRef.current, {
        y: '30vh',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header 
      ref={containerRef}
      className="relative h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden bg-brand-obsidian"
    >
      {/* Background Image (300 SL) */}
      <div className="absolute inset-0 z-0 select-none">
        <img src="/images/hero_background.png" alt="Mercedes 300 SL" className="w-full h-full object-cover object-center opacity-70 mix-blend-lighten" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-obsidian/60 to-brand-obsidian z-10 pointer-events-none"></div>
      
      {/* Decorative background circle / light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none z-10"></div>

      <div ref={textRef} className="z-20 relative mt-[-5vh]">
        <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] font-bold text-brand-gold mb-6 tracking-tighter leading-none shadow-sm drop-shadow-lg">
          BETSALEEL <br/>
          <span className="italic font-light text-brand-sepia">CLOVIS</span>
        </h1>
        <p className="font-sans text-xl md:text-2xl tracking-[0.4em] uppercase text-brand-sepia/70">
          Data Engineer
        </p>
      </div>
      
      <div className="absolute bottom-12 z-20 flex flex-col items-center opacity-70">
        <span className="text-sm font-sans tracking-widest mb-2 uppercase text-brand-gold/60 animate-pulse">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent"></div>
      </div>
    </header>
  );
};
