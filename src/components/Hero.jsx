import { useState } from 'react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Dumbbell, HeartPulse, Menu, MessageCircle, Play, Sparkles, Trophy, UsersRound, X } from 'lucide-react';
import { photos } from '../data/content';
import heroVideo from '../assets/hero.mp4';
import { scrollToSection } from '../utils/scrollTo';
import Brand from './Brand';

const highlights = [
  { label: 'Clientes', icon: UsersRound, target: 'eventos' },
      { label: 'Cross training', icon: Activity, target: 'treinos' },
      { label: 'Musculação', icon: Dumbbell, target: 'treinos' },
      { label: 'Cardio', icon: HeartPulse, target: 'treinos' },
      { label: 'Saúde', icon: Sparkles, target: 'manifesto' },
      { label: 'Feedback', icon: Trophy, target: 'contacto' },
      { label: 'WhatsApp', icon: MessageCircle, target: 'contacto' },
];

export default function Hero() {
      const [menuOpen, setMenuOpen] = useState(false);
      const [highlightsOpen, setHighlightsOpen] = useState(false);

      const navigateTo = (id) => {
            scrollToSection(id);
            setMenuOpen(false);
            setHighlightsOpen(false);
      };

      return (
            <section className="hero" id="inicio" style={{ backgroundImage: `url(${photos.heroPoster})` }}>
                  <video
                        className="hero-video"
                        src={heroVideo}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        aria-hidden="true"
                  />
                  <header className="nav wrap">
                        <Brand />

                        <button
                              className="menu-toggle"
                              onClick={() => setMenuOpen((open) => !open)}
                              aria-label="Abrir menu"
                        >
                              {menuOpen ? <X /> : <Menu />}
                        </button>

                        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
                              <button onClick={() => navigateTo('treinos')}>Treinos</button>
                              <button onClick={() => navigateTo('planos')}>Planos</button>
          <button onClick={() => navigateTo('eventos')}>Eventos</button>
                              <div className={`nav-highlight-wrap ${highlightsOpen ? 'highlight-open' : ''}`}>
                                    <button className="nav-highlight-toggle" aria-expanded={highlightsOpen} onClick={() => setHighlightsOpen((open) => !open)}>Destaques <span>⌄</span></button>
                                    <div className="nav-highlight-menu">
                                          {highlights.map(({ label, icon: Icon, target }, index) => (
                                                <button className="nav-highlight-item" key={label} onClick={() => navigateTo(target)}>
                                                      <span className={`nav-highlight-icon highlight-${index + 1}`}><Icon size={17} strokeWidth={2.1} /></span>
                                                      {label}
                                                </button>
                                          ))}
                                    </div>
                              </div>
                              <button onClick={() => navigateTo('contacto')}>Contactos</button>
                        </nav>

                        <button className="nav-cta" onClick={() => navigateTo('visita')}>
                              MARCAR VISITA <ArrowUpRight size={15} />
                        </button>
                  </header>

                  <div className="hero-copy wrap">
                        <div className="eyebrow">
                              <span className="live-dot" /> O TEU ESPAÇO. O TEU RITMO.
                        </div>
                        <h1>Mais forte.<br /><em>Mais tu.</em></h1>
                        <p>
                              Um espaço para evoluíres, treinares com intenção<br className="desktop" />
                              {' '}e descobrires do que és capaz.
                        </p>
                        <div className="hero-actions">
                              <button className="button button-lime" onClick={() => navigateTo('planos')}>
                                    ENCONTRA O TEU PLANO <ArrowRight size={17} />
                              </button>
                              <button className="text-link" onClick={() => navigateTo('treinos')}>
                                    <span className="play-outline"><Play size={12} fill="currentColor" /></span>
                                    {' '}DESCOBRE O 26.GYM
                              </button>
                        </div>
                  </div>

                  <div className="hero-foot wrap">
                        <span>LUANDA, ANGOLA · 08°50' S 13°14' E</span>
                        <button onClick={() => navigateTo('manifesto')}>
                              DESLIZA PARA EXPLORAR <ArrowDown size={14} />
                        </button>
        <span>SEG—SEX · 05:00—21:00</span>
                  </div>
            </section>
      );
}
