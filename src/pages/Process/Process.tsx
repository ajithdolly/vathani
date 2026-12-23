import React, { useEffect } from 'react';
import { Sprout, FlameKindling, Package, Truck, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import './Process.css';

const steps = [
  {
    icon: <Sprout size={32} />,
    number: '01',
    title: 'Ingredient Selection',
    desc: 'We work directly with trusted Kerala farmers to select only the finest, freshest produce — harvested at the right time for peak flavour and nutrition.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop',
  },
  {
    icon: <CheckCircle2 size={32} />,
    number: '02',
    title: 'Quality Check',
    desc: 'Every batch is carefully inspected to ensure it meets our standards for freshness, appearance and quality before it moves to the next stage.',
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800&auto=format&fit=crop',
  },
  {
    icon: <FlameKindling size={32} />,
    number: '03',
    title: 'Cleaning & Preparation',
    desc: 'Each item is carefully cleaned, trimmed and prepared — removing outer layers, cutting to size and making it ready for immediate use in your kitchen.',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=800&auto=format&fit=crop',
  },
  {
    icon: <Package size={32} />,
    number: '04',
    title: 'Packaging',
    desc: 'The cleaned produce is packed in hygienic, right-sized packaging designed to maintain freshness from our unit to your kitchen.',
    image: 'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=800&auto=format&fit=crop',
  },
  {
    icon: <Truck size={32} />,
    number: '05',
    title: 'Fresh Delivery',
    desc: 'Your Vathani produce is dispatched fresh, bringing the authentic taste of Kerala directly to your doorstep.',
    image: 'https://images.unsplash.com/photo-1570979623895-c0e18abfbddc?w=800&auto=format&fit=crop',
  },
];

const Process: React.FC = () => {
  useEffect(() => {
    document.title = 'Our Process | Vathani – VS Agro Foods';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="process-page">
      {/* Hero */}
      <section className="process-hero">
        <div className="process-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&auto=format&fit=crop"
            alt="Kerala farm"
          />
          <div className="process-hero__overlay" />
        </div>
        <div className="container process-hero__content">
          <ScrollReveal>
            <span className="process-hero__eyebrow">The Vathani Way</span>
            <h1 className="process-hero__title">
              Tradition in<br /><em>Every Flavour.</em>
            </h1>
            <p className="process-hero__sub">
              From our farmers' fields to your kitchen — a journey that preserves
              the natural goodness and authentic taste of Kerala's finest produce.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Process steps */}
      <section className="process-steps section-pad-lg">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Process"
              title="From Farm to Your Table"
              subtitle="Five careful steps that ensure every Vathani product arrives fresh, clean and full of natural goodness."
            />
          </ScrollReveal>

          <div className="process-timeline">
            {steps.map((step, i) => (
              <ScrollReveal
                key={step.number}
                delay={i * 0.1}
                direction={i % 2 === 0 ? 'left' : 'right'}
              >
                <div className={`process-step ${i % 2 !== 0 ? 'process-step--reverse' : ''}`}>
                  <div className="process-step__image-col">
                    <div className="process-step__image-wrap">
                      <img src={step.image} alt={step.title} loading="lazy" />
                      <div className="process-step__number">{step.number}</div>
                    </div>
                  </div>
                  <div className="process-step__connector">
                    <div className="process-step__dot">
                      {step.icon}
                    </div>
                    {i < steps.length - 1 && <div className="process-step__line" />}
                  </div>
                  <div className="process-step__text-col">
                    <h3 className="process-step__title">{step.title}</h3>
                    <p className="process-step__desc">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="process-commitment section-pad bg-green">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Commitment"
              title="Quality You Can Trust"
              subtitle="We believe the best food starts with the best ingredients, handled with care at every step."
              light
            />
          </ScrollReveal>
          <div className="process-commitment__grid">
            {[
              { label: 'Sourced from Kerala', value: '100%' },
              { label: 'Product Varieties', value: '12+' },
              { label: 'Farmer Partners', value: '50+' },
              { label: 'Years of Experience', value: '10+' },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="process-stat">
                  <span className="process-stat__value">{stat.value}</span>
                  <span className="process-stat__label">{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Process;
