import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { plans } from '../data/content';
import { scrollToSection } from '../utils/scrollTo';

export default function Pricing() {
      return (
            <section className="pricing section-pad" id="planos">
                  <div className="section-heading wrap">
                        <div>
                              <span className="eyebrow muted">INVESTE EM TI</span>
                              <h2>O teu plano.<br /><em>O teu próximo nível.</em></h2>
                        </div>
                        <p>Sem complicações. Escolhe o apoio<br />que faz sentido para ti.</p>
                  </div>

                  <div className="pricing-grid wrap">
                        {plans.map((plan) => (
                              <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                                    {plan.featured && <span className="popular">MAIS ESCOLHIDO <span>✳</span></span>}
                                    <span className="plan-name">{plan.name}</span>
                                    <p className="plan-description">{plan.description}</p>
                                    <div className="price">
                                          <span className="currency">AKZ</span>{plan.price}<span className="per">/ mês</span>
                                    </div>
                                    <div className="price-divider" />
                                    {plan.features.map((feature) => (
                                          <div className="feature" key={feature}><Check size={15} />{feature}</div>
                                    ))}
                                    <button
                                          className={plan.featured ? 'button button-lime full' : 'button button-outline full'}
                                          onClick={() => scrollToSection('contacto')}
                                    >
                                          ESCOLHER PLANO <ArrowRight size={16} />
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
