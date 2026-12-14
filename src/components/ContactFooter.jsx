import { ArrowUpRight } from 'lucide-react';
import Brand from './Brand';

export default function ContactFooter() {
      return (
            <>
                  <section className="contact section-pad" id="contacto">
                        <div className="contact-inner wrap">
                              <div>
                                    <span className="eyebrow">A TUA VEZ</span>
                                    <h2>O próximo passo<br />é <em>teu.</em></h2>
                              </div>
                              <div className="contact-copy">
                                    <p>Vem conhecer o espaço, fala com a nossa equipa e encontra o plano certo para ti.</p>
                                    <a
                                          className="button button-lime"
                                          href="https://wa.me/244928935444?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20o%2026.gym."
                                          target="_blank"
                                          rel="noopener noreferrer"
                                    >
                                          FALA CONNOSCO NO WHATSAPP <ArrowUpRight size={16} />
                                    </a>
                                    <span className="contact-note">PRIMEIRO TREINO? COMEÇA COM UMA VISITA.</span>
                              </div>
                        </div>
                  </section>

                  <footer className="footer wrap">
                        <Brand footer />
                        <span>© 2026 26.GYM · LUANDA, ANGOLA</span>
                        <div>
                              <a href="#planos">PLANOS</a>
                              <a href="#eventos">EVENTOS</a>
                              <a href="#visita">VISITAS</a>
                              <a href="#contacto">CONTACTO</a>
                        </div>
                  </footer>
            </>
      );
}
