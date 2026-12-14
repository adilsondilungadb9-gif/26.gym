import reels1 from '../assets/reels1.mp4';
import reels2 from '../assets/reels2.mp4';
import reels3 from '../assets/reels3.mp4';
import reels4 from '../assets/reels4.mp4';

export const photos = {
      heroPoster: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=90',
};

export const programs = [
  { tag: 'FORÇA', title: <>Fica mais forte.<br /><em>Um treino de cada vez.</em></>, videoSrc: reels1, number: '01' },
  { tag: 'PERSONAL TRAINING', title: <>O plano certo.<br /><em>Feito para ti.</em></>, videoSrc: reels2, number: '02' },
  { tag: 'CONDIÇÃO FÍSICA', title: <>Mais energia<br /><em>para a tua vida.</em></>, videoSrc: reels3, number: '03' },
  { tag: 'TREINO LIVRE', title: <>O teu ritmo.<br /><em>As tuas regras.</em></>, videoSrc: reels4, number: '04' },
];

export const plans = [
      { name: 'LIVRE', price: '25.000', description: 'Para treinares ao teu ritmo, sem limites.', features: ['Acesso ao ginásio', 'Treino livre', 'Avaliação inicial'], featured: false },
      { name: 'COM PT', price: '35.000', description: 'Acompanhamento próximo. Evolução com intenção.', features: ['Tudo do plano Livre', '4 sessões com PT / mês', 'Plano de treino personalizado'], featured: true },
      { name: 'ILIMITADO', price: '89.000', description: 'Atenção total para chegares mais longe.', features: ['Tudo do plano Livre', '8 sessões com PT / mês', 'Acompanhamento contínuo'], featured: false },
];

export const programFilters = ['TODOS', 'FORÇA', 'PERSONAL', 'TREINO LIVRE'];

export const videoCaptions = [
      'Aparece. Dá o primeiro passo.',
      'Cada repetição conta.',
      'Mais uma razão para voltar.',
];
