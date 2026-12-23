import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Package, ShoppingBag, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import Hero from '../../components/Hero/Hero';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ProductCard from '../../components/ProductCard/ProductCard';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import { getFeaturedProducts } from '../../data/products';
import './Home.css';

const highlights = [
  {
    icon: <Leaf size={28} />,
    title: 'Farm Fresh',
    desc: 'Harvested directly from Kerala farms and delivered fresh to your table.',
  },
  {
    icon: <CheckCircle2 size={28} />,
    title: 'Authentic Recipes',
    desc: 'Traditional Kerala varieties — the same produce your grandparents knew.',
  },
  {
    icon: <Package size={28} />,
    title: 'Cleaned & Ready',
    desc: 'Pre-cleaned and prepared, saving you time without compromising quality.',
  },
  {
    icon: <ShoppingBag size={28} />,
    title: 'Convenient Packs',
    desc: 'Right-sized packs for families and individuals — no waste, just flavour.',
  },
];

const testimonials = [
  {
    text: 'The tender jackfruit is exactly how I remember it from my grandmother\'s kitchen. Absolutely fresh and flavourful.',
    name: 'Priya Nair',
    location: 'Kozhikode',
  },
  {
    text: 'Vathani\'s green pepper is the freshest I\'ve found. The aroma is incredible — straight from the vine.',
    name: 'Suresh Menon',
    location: 'Bangalore',
  },
  {
    text: 'As a Keralite living abroad, Vathani brings me back home with every pack. The quality is outstanding.',
    name: 'Anjali Thomas',
    location: 'Dubai',
  },
];

const Home: React.FC = () => {
  const featured = getFeaturedProducts();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubmitted(true);
  };

  return (
    <main className="home">
      <Hero />

      {/* Highlights */}
      <section id="highlights" className="highlights section-pad">
        <div className="container">
          <div className="highlights__grid">
            {highlights.map((h, i) => (
              <ScrollReveal key={h.title} delay={i * 0.1}>
                <div className="highlight-card">
                  <div className="highlight-card__icon">{h.icon}</div>
                  <h3 className="highlight-card__title">{h.title}</h3>
                  <p className="highlight-card__desc">{h.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section-pad bg-ivory">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Products"
              title="Flavours You'll Love"
              subtitle="Fresh, traditional Kerala produce — harvested with care and packed to preserve every bit of natural goodness."
            />
          </ScrollReveal>
          <div className="products-grid">
            {featured.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.08}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="home__cta-row">
              <Link to="/products" className="btn btn--dark">
                View All Products <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Story section */}
      <section className="story section-pad-lg">
        <div className="container story__inner">
          <ScrollReveal direction="left" className="story__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop"
              alt="Kerala landscape"
              className="story__image"
            />
            <div className="story__image-badge">
              <Star size={16} />
              <span>Kerala's Own</span>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" className="story__content">
            <span className="story__eyebrow">Our Story</span>
            <h2 className="story__title">
              From the Heart of Kerala<br />
              <em>to Your Table.</em>
            </h2>
            <p className="story__text">
              Vathani was born from a simple love for Kerala's extraordinary produce.
              In a land blessed with lush forests, fertile plains and backwaters,
              food has always been an expression of culture, care and community.
            </p>
            <p className="story__text">
              We are VS Agro Foods, based in Calicut. Our mission is to bring you
              the finest jackfruit, banana, vegetables and spices — directly from
              trusted Kerala farmers, cleaned, packed and delivered fresh.
            </p>
            <ul className="story__points">
              <li><CheckCircle2 size={16} /> Sourced from Kerala farms</li>
              <li><CheckCircle2 size={16} /> Cleaned and packed with care</li>
              <li><CheckCircle2 size={16} /> Preserving traditional food culture</li>
            </ul>
            <Link to="/about" className="btn btn--dark">
              Discover Our Story <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section-pad bg-green">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Browse by Category"
              title="Explore What We Offer"
              subtitle="From the spice gardens to the banana groves — a full range of Kerala's finest produce."
              light
            />
          </ScrollReveal>
          <div className="categories__grid">
            {[
              {
                label: 'Jackfruit',
                slug: 'jackfruit',
                img: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=600&auto=format&fit=crop',
                count: 3,
              },
              {
                label: 'Banana',
                slug: 'banana',
                img: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop',
                count: 3,
              },
              {
                label: 'Vegetables',
                slug: 'vegetables',
                img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop',
                count: 1,
              },
              {
                label: 'Tubers & Roots',
                slug: 'tubers',
                img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop',
                count: 4,
              },
              {
                label: 'Spices',
                slug: 'spices',
                img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop',
                count: 1,
              },
            ].map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 0.08}>
                <Link to={`/products?category=${cat.slug}`} className="cat-card">
                  <img src={cat.img} alt={cat.label} className="cat-card__img" loading="lazy" />
                  <div className="cat-card__overlay" />
                  <div className="cat-card__info">
                    <span className="cat-card__count">{cat.count} products</span>
                    <h3 className="cat-card__label">{cat.label}</h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials section-pad">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What People Say"
              title="Loved by Kerala Food Enthusiasts"
            />
          </ScrollReveal>
          <div className="testimonials__grid">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <div className="testimonial-card">
                  <div className="testimonial-card__stars">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testimonial-card__text">"{t.text}"</p>
                  <div className="testimonial-card__author">
                    <div className="testimonial-card__avatar">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="testimonial-card__name">{t.name}</p>
                      <p className="testimonial-card__location">{t.location}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter section-pad">
        <div className="container">
          <div className="newsletter__inner">
            <ScrollReveal className="newsletter__content">
              <span className="newsletter__eyebrow">Stay in Touch</span>
              <h2 className="newsletter__title">Stay Connected With Our Flavours</h2>
              <p className="newsletter__sub">
                Get updates on new products, seasonal specials and Kerala food stories
                delivered directly to your inbox.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.15} className="newsletter__form-wrap">
              {submitted ? (
                <motion.div
                  className="newsletter__success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle2 size={32} />
                  <p>Thank you for subscribing! We'll be in touch soon.</p>
                </motion.div>
              ) : (
                <form className="newsletter__form" onSubmit={handleNewsletter} noValidate>
                  <div className="newsletter__field">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                      className={emailError ? 'has-error' : ''}
                    />
                    <button type="submit" className="btn btn--primary">
                      Subscribe
                    </button>
                  </div>
                  {emailError && <p className="newsletter__error">{emailError}</p>}
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
