import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Leaf, Package, Thermometer, ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ProductCard from '../../components/ProductCard/ProductCard';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import { getProductBySlug, getRelatedProducts } from '../../data/products';
import './ProductDetails.css';

const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) document.title = `${product.name} | Vathani`;
  }, [slug, product]);

  if (!product) return <Navigate to="/products" replace />;

  const related = getRelatedProducts(product, 3);

  return (
    <main className="product-details">
      {/* Breadcrumb */}
      <div className="product-details__breadcrumb">
        <div className="container">
          <Link to="/products" className="product-details__back">
            <ArrowLeft size={16} /> Back to Products
          </Link>
        </div>
      </div>

      {/* Main */}
      <section className="container product-details__main">
        <motion.div
          className="product-details__image-col"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="product-details__image-wrap">
            <img src={product.image} alt={product.name} className="product-details__image" />
            <span className="product-details__badge">{product.category}</span>
          </div>
        </motion.div>

        <motion.div
          className="product-details__info-col"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="product-details__malayalam">{product.malayalamName}</span>
          <h1 className="product-details__name">{product.name}</h1>
          <p className="product-details__desc">{product.longDescription}</p>

          {/* Weights */}
          <div className="product-details__section">
            <h3 className="product-details__section-title">
              <Package size={16} /> Available Pack Sizes
            </h3>
            <div className="product-details__weights">
              {product.availableWeights.map((w) => (
                <button key={w} className="product-details__weight">{w}</button>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="product-details__section">
            <h3 className="product-details__section-title">
              <Leaf size={16} /> Health Benefits
            </h3>
            <ul className="product-details__benefits">
              {product.benefits.map((b) => (
                <li key={b}>
                  <CheckCircle2 size={15} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="product-details__meta-grid">
            <div className="product-details__meta-card">
              <Thermometer size={18} />
              <div>
                <p className="product-details__meta-label">Storage</p>
                <p className="product-details__meta-val">{product.storageInstructions}</p>
              </div>
            </div>
            <div className="product-details__meta-card">
              <ChefHat size={18} />
              <div>
                <p className="product-details__meta-label">Preparation</p>
                <p className="product-details__meta-val">{product.preparationInstructions}</p>
              </div>
            </div>
          </div>

          <div className="product-details__actions">
            <Link to="/contact" className="btn btn--primary">
              Enquire Now
            </Link>
            <Link to="/products" className="btn btn--dark">
              All Products
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="product-details__related section-pad bg-cream">
          <div className="container">
            <ScrollReveal>
              <SectionHeading
                eyebrow="You May Also Like"
                title="More from This Category"
                align="center"
              />
            </ScrollReveal>
            <div className="product-details__related-grid">
              {related.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 0.1}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetails;
