import { useState } from 'react';
import { ArrowRight, Play, Plus } from 'lucide-react';
import { programFilters, programs } from '../data/content';
import { scrollToSection } from '../utils/scrollTo';

export default function Programs() {
      const [activeFilter, setActiveFilter] = useState('TODOS');
      const [activeVideo, setActiveVideo] = useState(null);

      const filteredPrograms = activeFilter === 'TODOS'
            ? programs
            : programs.filter((program) => program.tag.includes(activeFilter));

      const playCardVideo = (event, videoSrc) => {
            setActiveVideo(videoSrc);
            event.currentTarget.closest('.program-card')?.querySelector('video')?.play().catch(() => {});
      };

      const stopCardVideo = (event, videoSrc) => {
            const video = event.currentTarget.closest('.program-card')?.querySelector('video');
            video?.pause();
            if (video) video.currentTime = 0;
            setActiveVideo((current) => current === videoSrc ? null : current);
      };

      return (
            <section className="programs section-pad" id="treinos">
                  <div className="section-heading wrap">
                        <div>
                              <span className="eyebrow muted">ENCONTRA O TEU CAMINHO</span>
                              <h2>Treina com <em>intenção.</em></h2>
                        </div>
                        <p>Seja qual for o teu ponto de partida,<br />há espaço para crescer.</p>
                  </div>

                  <div className="filters wrap">
                        {programFilters.map((filter) => (
                              <button
                                    key={filter}
                                    className={activeFilter === filter ? 'filter active' : 'filter'}
                                    onClick={() => setActiveFilter(filter)}
                              >
                                    {filter}
                              </button>
                        ))}
                  </div>

                  <div className="program-grid wrap">
                        {filteredPrograms.map((item) => (
                              <article
            className={`program-card ${item.videoSrc ? 'has-video' : ''}`}
                                    key={item.number}
                                    data-video-src={item.videoSrc}
                                    style={{ backgroundImage: 'linear-gradient(0deg,rgba(0,0,0,.87),transparent 68%)' }}
            onMouseEnter={(event) => item.videoSrc && playCardVideo(event, item.videoSrc)}
            onMouseLeave={(event) => item.videoSrc && stopCardVideo(event, item.videoSrc)}
            onTouchStart={(event) => item.videoSrc && playCardVideo(event, item.videoSrc)}
                              >
            {item.videoSrc && (
              <>
                  <video
                    className="program-video"
                    src={item.videoSrc}
                    title={`Vídeo de treino 26.gym: ${item.tag}`}
                    autoPlay={activeVideo === item.videoSrc}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
              </>
            )}
                                    <span className="card-top"><span>{item.tag}</span><span>{item.number}</span></span>
                                    <h3>{item.title}</h3>
            {item.videoSrc ? (
              <button
                className="card-play"
                aria-label={`Reproduzir vídeo: ${item.tag}`}
                onClick={(event) => { event.stopPropagation(); playCardVideo(event, item.videoSrc); }}
              >
                <Play size={16} fill="currentColor" />
              </button>
            ) : (
              <button className="card-plus" aria-label={`Saber mais: ${item.tag}`} onClick={() => scrollToSection('planos')}>
                <Plus size={18} />
              </button>
            )}
                              </article>
                        ))}
                  </div>

                  <div className="section-rule wrap">
                        <span>01 — 04</span><div /><span>DESLIZA PARA DESCOBRIR <ArrowRight size={14} /></span>
                  </div>
            </section>
      );
}
