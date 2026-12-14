import { useEffect, useRef } from 'react';
import '../manifesto.css';

export default function Manifesto() {
      const sectionRef = useRef(null);

      useEffect(() => {
            const section = sectionRef.current;
            if (!section || !('IntersectionObserver' in window)) {
                  section?.classList.add('is-visible');
                  return undefined;
            }

            const observer = new IntersectionObserver(([entry]) => {
                  if (entry.isIntersecting) {
                        section.classList.add('is-visible');
                        observer.disconnect();
                  }
            }, { threshold: 0.25 });

            observer.observe(section);
            return () => observer.disconnect();
      }, []);

      return (
            <section className="manifesto section-pad" id="manifesto" ref={sectionRef}>
                  <div className="manifesto-inner">
                        <span className="eyebrow muted">TREINAR MUDA TUDO</span>
                        <h2>Não é só sobre<br />como <em>te vês.</em></h2>
                        <p>
                              É sobre a confiança que levas contigo.<br />
                              A energia que ganhas. A versão de ti<br className="desktop" />
                              {' '}que descobres pelo caminho.
                        </p>
                        <span className="manifesto-index">26° 00' 00" — O TEU PRÓXIMO NÍVEL</span>
                  </div>
                  <div className="manifesto-ring">26<span>.</span></div>
            </section>
      );
}
