import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Sprout, Award } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import './About.css';

const values = [
  {
    icon: <Sprout size={28} />,
    title: 'Farm Fresh',
    desc: 'Every product is sourced directly from trusted Kerala farms, ensuring peak freshness and quality.',
  },
  {
    icon: <Heart size={28} />,
    title: 'Made with Love',
    desc: 'Packed with the same care and attention your family gives to preparing traditional Kerala meals.',
  },
  {
    icon: <Users size={28} />,
    title: 'Supporting Farmers',
    desc: 'By choosing Vathani, you support local Kerala farmers and the communities they sustain.',
  },
  {
    icon: <Award size={28} />,
    title: 'Quality First',
    desc: 'We select only the finest produce, cleaned and packed to maintain its natural goodness.',
  },
];

const About: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us | Vathani – VS Agro Foods';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__bg">
          <img
            src="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600&auto=format&fit=crop"
            alt="Kerala fields"
          />
          <div className="about-hero__overlay" />
        </div>
        <div className="container about-hero__content">
          <ScrollReveal>
            <span className="about-hero__eyebrow">Our Story</span>
            <h1 className="about-hero__title">
              Bringing Kerala's Home<br />
              <em>Flavours to Your Table.</em>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-ivory">
        <div className="container about-story">
          <ScrollReveal direction="left" className="about-story__image-col">
            <img
              src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=800&auto=format&fit=crop"
              alt="Jackfruit harvest"
              className="about-story__img"
            />
          </ScrollReveal>
          <ScrollReveal direction="right" className="about-story__text-col">
            <SectionHeading
              eyebrow="Our Beginning"
              title="A Love Letter to Kerala's Fields"
              align="left"
            />
            <p>
              Vathani was born from a simple but powerful idea: Kerala's fields and
              forests produce some of the most extraordinary food in the world.
              Jackfruit that weighs as much as a child, bananas in dozens of varieties,
              spices that shaped global trade routes, and tubers that sustained
              generations of Keralites.
            </p>
            <p>
              We are VS Agro Foods, based in Vadakkethadathil, Calicut. Our founders grew
              up watching their families tend to farms and cook with ingredients plucked
              fresh each morning. That closeness to the land is what we try to bring
              to every pack of Vathani produce.
            </p>
            <p>
              Our mission is simple: take the finest Kerala-grown produce, clean and
              prepare it with care, and deliver it fresh to your kitchen — wherever
              you are.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-cream">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What We Stand For"
              title="Our Philosophy"
              subtitle="Four principles that guide everything we do at Vathani."
            />
          </ScrollReveal>
          <div className="about-values">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="about-value-card">
                  <div className="about-value-card__icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kerala section */}
      <section className="section-pad-lg about-kerala">
        <div className="container about-kerala__inner">
          <ScrollReveal direction="right" className="about-kerala__text">
            <SectionHeading
              eyebrow="Our Connection"
              title="Rooted in the Land of Spices"
              align="left"
            />
            <p>
              Kerala — "God's Own Country" — is not just where we operate; it is
              who we are. This small southern state contains more biodiversity per
              square kilometre than almost anywhere on Earth. Its Western Ghats are a
              UNESCO World Heritage Site and the source of India's most prized spices
              and produce.
            </p>
            <p>
              Our green pepper comes from Wayanad and Idukki. Our jackfruit grows in
              home gardens across Malabar. Our bananas, tubers and vegetables are
              cultivated by small farmers who have been growing them for generations.
            </p>
            <p>
              When you buy Vathani, you are connected to this land and these people.
              You are choosing food with a story — one that starts in the soil and
              ends at your dining table.
            </p>
            <Link to="/products" className="btn btn--dark">
              Explore Our Products <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
          <ScrollReveal direction="left" className="about-kerala__image-col">
            <img
              src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop"
              alt="Kerala spices"
              className="about-kerala__img"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta section-pad">
        <div className="container about-cta__inner">
          <ScrollReveal>
            <h2 className="about-cta__title">
              Taste the Difference of <em>Real Kerala Produce.</em>
            </h2>
            <p className="about-cta__sub">
              Fresh from the farms of Calicut, delivered to your kitchen.
            </p>
            <div className="about-cta__actions">
              <Link to="/products" className="btn btn--primary">Explore Products <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn btn--ghost">Get in Touch</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default About;
