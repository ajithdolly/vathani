import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Phone, Mail, MapPin, Share2, MessageCircle, PlayCircle } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer__main container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <div className="footer__logo-icon"><Leaf size={20} /></div>
            <span>Vathani</span>
          </Link>
          <p className="footer__tagline">From Fields &amp; Home</p>
          <p className="footer__desc">
            VS Agro Foods brings the authentic flavours of Kerala to your table —
            fresh, natural and lovingly packed.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Instagram" className="footer__social-link"><Share2 size={18} /></a>
            <a href="#" aria-label="Facebook" className="footer__social-link"><MessageCircle size={18} /></a>
            <a href="#" aria-label="Youtube" className="footer__social-link"><PlayCircle size={18} /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Quick Links</h4>
          <ul className="footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/process">Our Process</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Products</h4>
          <ul className="footer__list">
            <li><Link to="/products?category=jackfruit">Jackfruit</Link></li>
            <li><Link to="/products?category=banana">Banana</Link></li>
            <li><Link to="/products?category=vegetables">Vegetables</Link></li>
            <li><Link to="/products?category=tubers">Tubers &amp; Roots</Link></li>
            <li><Link to="/products?category=spices">Spices</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Contact</h4>
          <ul className="footer__contact-list">
            <li>
              <MapPin size={15} />
              <span>Vadakkethadathil, Santhi Nagar P.O,<br />Calicut, Kerala – 673582</span>
            </li>
            <li>
              <Phone size={15} />
              <span>+91 9495 478 723<br />+91 9946 571 064</span>
            </li>
            <li>
              <Mail size={15} />
              <span>vsagencies72@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} VS Agro Foods — Vathani. All rights reserved.</p>
          <p>www.vsagrofoods.com</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
