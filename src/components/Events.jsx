import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import gapEvent from '../assets/events/a.jpg';
import octoberEvent from '../assets/events/b.jpg';
import eventPhotoOne from '../assets/events/event-01.png';
import eventPhotoTwo from '../assets/events/event-02.png';

const eventPhotos = [
  { image: gapEvent, category: 'AULA ESPECIAL', title: '3.ª edição de GAP', detail: '26 SET · 09H00' },
  { image: octoberEvent, category: 'SAÚDE E BEM-ESTAR', title: 'Outubro Rosa', detail: 'Cuidar também faz parte do treino.' },
  { image: eventPhotoOne, category: 'COMUNIDADE', title: 'Treinar lado a lado.', detail: 'Momentos partilhados no 26.gym.' },
  { image: eventPhotoTwo, category: 'MOVIMENTO', title: 'Cada pessoa conta.', detail: 'Energia de treino em equipa.' },
];

export default function Events() {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <>
      <section className="events section-pad" id="eventos">
        <div className="section-heading wrap">
          <div>
            <span className="eyebrow muted">A NOSSA COMUNIDADE EM AÇÃO</span>
            <h2>Momentos que <em>já vivemos.</em></h2>
          </div>
          <p>Um olhar sobre os encontros, treinos e pessoas<br />que fazem parte do 26.gym.</p>
        </div>

        <div className="event-gallery wrap">
          {eventPhotos.map((photo, index) => (
            <button className={`event-gallery-card event-gallery-card-${index + 1}`} key={photo.image} onClick={() => setActivePhoto(photo)} aria-label={`Ver imagem: ${photo.title}`}>
              <img src={photo.image} alt={photo.title} loading="lazy" />
              <span className="event-gallery-overlay">
                <span className="event-gallery-category">{photo.category}</span>
                <span className="event-gallery-title">{photo.title}</span>
                <span className="event-gallery-detail">{photo.detail}</span>
                <span className="event-gallery-open">VER MOMENTO <ArrowRight size={14} /></span>
              </span>
            </button>
          ))}
        </div>
        <p className="event-gallery-note wrap">Imagens de atividades e momentos partilhados pelo 26.gym.</p>
      </section>

      {activePhoto && (
        <div className="event-lightbox" role="presentation" onClick={() => setActivePhoto(null)}>
          <button className="event-lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Fechar imagem"><X size={22} /></button>
          <img src={activePhoto.image} alt={activePhoto.title} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </>
  );
}
