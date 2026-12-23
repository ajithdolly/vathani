import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Share2, MessageCircle, PlayCircle, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import './Contact.css';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', subject: '', message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact | Vathani – VS Agro Foods';
    window.scrollTo(0, 0);
  }, []);

  const validate = () => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email address.';
    }
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container contact-hero__inner">
          <span className="contact-hero__eyebrow">Get In Touch</span>
          <h1 className="contact-hero__title">Contact Us</h1>
          <p className="contact-hero__sub">
            Have a question about our products, want to place a bulk order, or simply
            want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="contact-main section-pad">
        <div className="container contact-main__grid">
          {/* Info */}
          <ScrollReveal direction="left" className="contact-info">
            <SectionHeading eyebrow="Our Details" title="Find Us" align="left" />

            <div className="contact-info__cards">
              <div className="contact-info__card">
                <div className="contact-info__icon"><MapPin size={22} /></div>
                <div>
                  <p className="contact-info__label">Address</p>
                  <p className="contact-info__value">
                    VS Agro Foods,<br />
                    Vadakkethadathil,<br />
                    Santhi Nagar P.O,<br />
                    Calicut, Kerala – 673582
                  </p>
                </div>
              </div>
              <div className="contact-info__card">
                <div className="contact-info__icon"><Phone size={22} /></div>
                <div>
                  <p className="contact-info__label">Phone</p>
                  <p className="contact-info__value">
                    +91 9495 478 723<br />
                    +91 9946 571 064
                  </p>
                </div>
              </div>
              <div className="contact-info__card">
                <div className="contact-info__icon"><Mail size={22} /></div>
                <div>
                  <p className="contact-info__label">Email</p>
                  <p className="contact-info__value">vsagencies72@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="contact-info__social">
              <p className="contact-info__label">Follow Us</p>
              <div className="contact-info__social-links">
                <a href="#" aria-label="Instagram" className="contact-social-btn">
                  <Share2 size={18} />
                </a>
                <a href="#" aria-label="Facebook" className="contact-social-btn">
                  <MessageCircle size={18} />
                </a>
                <a href="#" aria-label="Youtube" className="contact-social-btn">
                  <PlayCircle size={18} />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="right" className="contact-form-col">
            {submitted ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="contact-success__icon"><CheckCircle2 size={48} /></div>
                <h3>Message Sent!</h3>
                <p>
                  Thank you for reaching out. We will get back to you as soon as
                  possible.
                </p>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      className={errors.name ? 'has-error' : ''}
                    />
                    {errors.name && <span className="contact-form__error">{errors.name}</span>}
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={errors.email ? 'has-error' : ''}
                    />
                    {errors.email && <span className="contact-form__error">{errors.email}</span>}
                  </div>
                </div>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 xxxxx xxxxx"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                    >
                      <option value="">Select a subject</option>
                      <option value="product">Product Enquiry</option>
                      <option value="order">Bulk Order</option>
                      <option value="delivery">Delivery Information</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="contact-form__field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us how we can help you…"
                    value={form.message}
                    onChange={handleChange}
                    className={errors.message ? 'has-error' : ''}
                  />
                  {errors.message && <span className="contact-form__error">{errors.message}</span>}
                </div>
                <button type="submit" className="btn btn--primary contact-form__submit">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default Contact;
