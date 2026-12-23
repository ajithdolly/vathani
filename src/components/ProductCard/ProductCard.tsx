import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ProductCard.css';
import type { Product } from '../../data/products';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <Link to={`/products/${product.slug}`} className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__img"
          loading="lazy"
        />
        <div className="product-card__overlay" />
        <span className="product-card__category">{product.category}</span>
      </div>
      <div className="product-card__body">
        <p className="product-card__malayalam">{product.malayalamName}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.shortDescription}</p>
        <div className="product-card__footer">
          <div className="product-card__weights">
            {product.availableWeights.map((w) => (
              <span key={w} className="product-card__weight">{w}</span>
            ))}
          </div>
          <span className="product-card__cta">
            View <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
