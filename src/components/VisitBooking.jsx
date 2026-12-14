import { useMemo, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, Clock3, Dumbbell, HeartPulse, UsersRound } from 'lucide-react';

const BOOKING_KEY = '26gym-visit-slots';
const workouts = [
  { id: 'musculacao', label: 'Musculação', icon: Dumbbell },
  { id: 'cross', label: 'Cross training', icon: Activity },
  { id: 'cardio', label: 'Cardio', icon: HeartPulse },
  { id: 'livre', label: 'Treino livre', icon: UsersRound },
];

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function hoursForDay(day) {
  if (day === 0) return { open: 8, close: 13 };
  if (day === 6) return { open: 7, close: 14 };
  return { open: 5, close: 21 };
}

function nextOpenDays(count = 14) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    return date;
  });
}

function readBookings() {
  try {
    const value = JSON.parse(window.localStorage.getItem(BOOKING_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function VisitBooking() {
  const days = useMemo(() => nextOpenDays(), []);
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(() => dateKey(days[0]));
  const [selectedTime, setSelectedTime] = useState('');
  const [workout, setWorkout] = useState('musculacao');
  const [visitType, setVisitType] = useState('sem-pt');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bookings, setBookings] = useState(readBookings);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const dateSlots = useMemo(() => {
    const chosenDay = days.find((day) => dateKey(day) === selectedDate) || days[0];
    const { open, close } = hoursForDay(chosenDay.getDay());
    return Array.from({ length: close - open }, (_, index) => `${String(open + index).padStart(2, '0')}:00`)
      .filter((time) => !bookings.some((booking) => booking.date === selectedDate && booking.time === time));
  }, [bookings, days, selectedDate]);

  const selectedDay = days.find((day) => dateKey(day) === selectedDate) || days[0];
  const formattedDate = selectedDay.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });
  const selectedWorkout = workouts.find((item) => item.id === workout)?.label;

  const nextStep = () => {
    if (step === 3 && !selectedTime) {
      setError('Escolhe um horário disponível para continuar.');
      return;
    }
    setError('');
    setStep((current) => Math.min(4, current + 1));
  };

  const submitBooking = (event) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Preenche o teu nome e telefone para enviar o pedido.');
      return;
    }
    const next = [...bookings, { date: selectedDate, time: selectedTime, type: visitType, workout }];
    setBookings(next);
    try {
      window.localStorage.setItem(BOOKING_KEY, JSON.stringify(next));
    } catch {
      // Keep the request visible for this session if local storage is unavailable.
    }
    const message = [
      'Olá! Quero pedir uma visita ao 26.gym.',
      `Nome: ${name.trim()}`,
      `Telefone: ${phone.trim()}`,
      `Dia: ${formattedDate}`,
      `Horário: ${selectedTime}`,
      `Treino: ${selectedWorkout}`,
      `Opção: ${visitType === 'com-pt' ? 'Diário com PT' : 'Diário sem PT'}`,
      'Podem confirmar a disponibilidade e o preço, por favor?',
    ].join('\n');
    const whatsappUrl = `https://wa.me/244928935444?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="visit section-pad" id="visita">
      <div className="section-heading wrap">
        <div>
          <span className="eyebrow muted">MARCA O TEU PRIMEIRO TREINO</span>
          <h2>O teu treino.<br /><em>À tua hora.</em></h2>
        </div>
        <p>Escolhe as opções, consulta os horários e deixa o teu contacto.</p>
      </div>

      <div className="booking-shell wrap">
        {!submitted ? (
          <>
            <div className="booking-progress" aria-label={`Etapa ${step} de 4`}>
              {[['01', 'Dia'], ['02', 'Treino'], ['03', 'Horário'], ['04', 'Contacto']].map(([number, label], index) => (
                <div className={`booking-progress-step ${step >= index + 1 ? 'active' : ''} ${step === index + 1 ? 'current' : ''}`} key={number}>
                  <span>{number}</span><small>{label}</small>
                </div>
              ))}
            </div>

            <form className="booking-wizard" onSubmit={submitBooking}>
              {step === 1 && (
                <div className="booking-panel">
                  <div className="booking-panel-heading"><span className="booking-step-icon"><CalendarDays size={20} /></span><div><span>ETAPA 01</span><h3>Em que dia queres vir?</h3><p>Escolhe uma data nos próximos 14 dias.</p></div></div>
                  <div className="date-picker">
                    {days.map((day) => {
                      const key = dateKey(day);
                      const isSelected = key === selectedDate;
                      return <button type="button" key={key} className={isSelected ? 'date-option selected' : 'date-option'} onClick={() => { setSelectedDate(key); setSelectedTime(''); setError(''); }}><span>{day.toLocaleDateString('pt-PT', { weekday: 'short' })}</span><strong>{day.getDate()}</strong><small>{day.toLocaleDateString('pt-PT', { month: 'short' })}</small></button>;
                    })}
                  </div>
                  <p className="booking-hours-note"><Clock3 size={15} /> Seg–Sex 05:00–21:00 · Sáb 07:00–14:00 · Dom/feriados 08:00–13:00</p>
                </div>
              )}

              {step === 2 && (
                <div className="booking-panel">
                  <div className="booking-panel-heading"><span className="booking-step-icon"><Dumbbell size={20} /></span><div><span>ETAPA 02</span><h3>O que gostarias de treinar?</h3><p>{selectedDay.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}</p></div></div>
                  <div className="workout-options">
                    {workouts.map(({ id, label, icon: Icon }) => <button type="button" className={workout === id ? 'workout-option selected' : 'workout-option'} key={id} onClick={() => setWorkout(id)}><Icon size={19} /><span>{label}</span>{workout === id && <Check size={15} />}</button>)}
                  </div>
                  <div className="visit-type-options">
                    <button type="button" className={visitType === 'sem-pt' ? 'visit-type selected' : 'visit-type'} onClick={() => setVisitType('sem-pt')}><span className="visit-type-radio" /><span><strong>DIÁRIO SEM PT</strong><small>Acesso ao treino livre</small></span><span className="visit-price">Preço a confirmar</span></button>
                    <button type="button" className={visitType === 'com-pt' ? 'visit-type selected' : 'visit-type'} onClick={() => setVisitType('com-pt')}><span className="visit-type-radio" /><span><strong>DIÁRIO COM PT</strong><small>Treino acompanhado por PT</small></span><span className="visit-price">Preço a confirmar</span></button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="booking-panel">
                  <div className="booking-panel-heading"><span className="booking-step-icon"><Clock3 size={20} /></span><div><span>ETAPA 03</span><h3>Escolhe a hora disponível</h3><p>{formattedDate}</p></div></div>
                  <div className="available-times">
                    {dateSlots.length ? dateSlots.map((time) => <button type="button" key={time} className={selectedTime === time ? 'time-option selected' : 'time-option'} onClick={() => { setSelectedTime(time); setError(''); }}>{time}</button>) : <p className="no-slots">Não há horários livres neste dia. Volta atrás e escolhe outra data.</p>}
                  </div>
                  <p className="availability-note">Os horários apresentados seguem o horário de funcionamento. A confirmação final depende da equipa do ginásio.</p>
                </div>
              )}

              {step === 4 && (
                <div className="booking-panel">
                  <div className="booking-panel-heading"><span className="booking-step-icon"><UsersRound size={20} /></span><div><span>ETAPA 04</span><h3>Como podemos falar contigo?</h3><p>Vamos usar estes dados para responder ao teu pedido.</p></div></div>
                  <div className="booking-summary"><span>RESUMO DO PEDIDO</span><strong>{formattedDate} · {selectedTime}</strong><small>{selectedWorkout} · {visitType === 'com-pt' ? 'Diário com PT' : 'Diário sem PT'} · preço a confirmar</small></div>
                  <div className="booking-fields"><label>Nome<input value={name} onChange={(event) => setName(event.target.value)} placeholder="O teu nome" autoComplete="name" required /></label><label>Telefone / WhatsApp<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+244 000 000 000" autoComplete="tel" required /></label></div>
                </div>
              )}

              {error && <p className="booking-error" role="alert">{error}</p>}
              <div className="booking-navigation">
                {step > 1 ? <button className="booking-back" type="button" onClick={() => { setStep((current) => current - 1); setError(''); }}><ArrowLeft size={15} /> VOLTAR</button> : <span />}
                {step < 4 ? <button className="button button-lime booking-next" type="button" onClick={nextStep}>CONTINUAR <ArrowRight size={16} /></button> : <button className="button button-lime booking-next" type="submit">SUBMETER PEDIDO <ArrowRight size={16} /></button>}
              </div>
            </form>
            <p className="booking-disclaimer">O pedido ficará à espera de confirmação do ginásio. Nesta versão, a agenda é uma demonstração local e ainda não envia os dados à equipa.</p>
          </>
        ) : (
          <div className="booking-success">
            <span className="booking-success-icon"><CheckCircle2 size={30} /></span>
            <span className="eyebrow muted">PEDIDO PREPARADO</span>
            <h3>Agora é aguardar<br /><em>a confirmação.</em></h3>
            <p>{formattedDate} às {selectedTime} · {selectedWorkout} · {visitType === 'com-pt' ? 'diário com PT' : 'diário sem PT'}.</p>
            <p className="booking-disclaimer">Abrimos uma mensagem para a equipa no WhatsApp. Confirma o envio da mensagem na aplicação para receberes a confirmação da visita.</p>
            <a className="button button-lime booking-whatsapp" href={`https://wa.me/244928935444?text=${encodeURIComponent(`Olá! Quero pedir uma visita ao 26.gym. Nome: ${name.trim()}. Telefone: ${phone.trim()}. Dia: ${formattedDate}. Horário: ${selectedTime}. Treino: ${selectedWorkout}. Opção: ${visitType === 'com-pt' ? 'Diário com PT' : 'Diário sem PT'}. Podem confirmar a disponibilidade e o preço, por favor?`)}`} target="_blank" rel="noopener noreferrer">ABRIR WHATSAPP <ArrowRight size={15} /></a>
            <button className="booking-back" onClick={() => { setSubmitted(false); setStep(1); setSelectedTime(''); setName(''); setPhone(''); }}>FAZER OUTRA MARCAÇÃO <ArrowRight size={15} /></button>
          </div>
        )}
      </div>
    </section>
  );
}
