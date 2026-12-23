import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=1600&auto=format&fit=crop"
          alt="Kerala backwaters"
          className="hero__bg-img"
        />
        <div className="hero__bg-overlay" />
      </div>

      <div className="hero__content container">
        <motion.span
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          From Fields &amp; Home
        </motion.span>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          Authentic Kerala
          <br />
          <em>Flavours,</em>
          <br />
          <span className="hero__title-accent">Fresh to Your Home.</span>
        </motion.h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Discover the taste of Kerala through carefully harvested farm produce —
          jackfruit, banana, spices and traditional vegetables, packed fresh from
          the fields of Calicut.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <Link to="/products" className="btn btn--primary">
            Explore Products <ArrowRight size={16} />
          </Link>
          <Link to="/about" className="btn btn--ghost">
            Our Story
          </Link>
        </motion.div>
      </div>

      <motion.a
        href="#highlights"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
};

export default Hero;
