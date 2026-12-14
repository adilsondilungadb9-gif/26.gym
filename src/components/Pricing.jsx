import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { plans } from '../data/content';
import { scrollToSection } from '../utils/scrollTo';
import '../pricing.css';

export default function Pricing() {
      return (
            <section className="pricing section-pad" id="planos">
                  <div className="pricing-heading wrap">
                        <span className="eyebrow muted">INVESTE EM TI</span>
                        <h2>O teu plano.<br /><em>O teu próximo nível.</em></h2>
                        <p>Escolhe como queres treinar. Há um plano para cada ritmo.</p>
                        <span className="pricing-period">PLANOS MENSAIS <i /> VALORES EM AKZ</span>
                  </div>

                  <div className="pricing-grid wrap">
                        {plans.map((plan) => (
                              <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                                    <div className="plan-card-top">
                                          <span className="plan-name">{plan.name}</span>
                                          {plan.featured && <span className="plan-recommended">RECOMENDADO</span>}
                                    </div>
                                    <p className="plan-description">{plan.description}</p>
                                    <div className="price">
                                          <span className="currency">Kz</span>{plan.price}<span className="per">/ mês</span>
                                    </div>
                                    <div className="price-divider" />
                                    {plan.features.map((feature) => (
                                          <div className="feature" key={feature}><Check size={15} />{feature}</div>
                                    ))}
                                    <button
                                          className={plan.featured ? 'button button-lime full' : 'button button-outline full'}
                                          onClick={() => scrollToSection('contacto')}
                                    >
                                          ESCOLHER ESTE PLANO <ArrowRight size={16} />
                                    </button>
                              </article>
                        ))}
                  </div>

                  <p className="pricing-note wrap">
                        Precisas de algo diferente?
                        <button onClick={() => scrollToSection('contacto')}>
                              Fala connosco sobre um plano à tua medida <ArrowUpRight size={14} />
                        </button>
                  </p>
            </section>
      );
}
