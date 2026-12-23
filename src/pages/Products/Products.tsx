import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../../components/ProductCard/ProductCard';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import { categories, getProductsByCategory } from '../../data/products';
import './Products.css';

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  useEffect(() => {
    document.title = 'Products | Vathani – VS Agro Foods';
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setActiveCategory(cat);
  }, [searchParams]);

  const handleCategory = (slug: string) => {
    setActiveCategory(slug);
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
    setSearch('');
  };

  let filtered = getProductsByCategory(activeCategory);

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }

  if (sort === 'az') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'za') filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));

  return (
    <main className="products-page">
      <div className="products-page__hero">
        <div className="container products-page__hero-inner">
          <span className="products-page__eyebrow">Fresh From Kerala</span>
          <h1 className="products-page__title">Explore Our Products</h1>
          <p className="products-page__sub">
            Discover our range of fresh jackfruit, banana, vegetables and spices —
            sourced from trusted Kerala farms and packed with care.
          </p>
        </div>
      </div>

      <div className="container products-page__body">
        {/* Filters bar */}
        <div className="products-page__toolbar">
          <div className="products-page__cats">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                className={`cat-filter ${activeCategory === cat.slug ? 'cat-filter--active' : ''}`}
                onClick={() => handleCategory(cat.slug)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="products-page__controls">
            <div className="products-page__search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search products…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="products-page__sort">
              <SlidersHorizontal size={15} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="default">Default</option>
                <option value="az">A – Z</option>
                <option value="za">Z – A</option>
              </select>
            </div>
          </div>
        </div>

        {/* Count */}
        <p className="products-page__count">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="products-page__grid">
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.05}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="products-page__empty">
            <p>No products found. Try a different search or category.</p>
            <button className="btn btn--dark" onClick={() => { setSearch(''); handleCategory('all'); }}>
              View All Products
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default Products;
