import contactHero from '../assets/contact_hero.png';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

const contactEmail = 'rhitvikverma.1999@gmail.com';
const contactPhone = '+91 77109 79446';
const contactEmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`;

function requestConsultation(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = `Consultation request from ${form.get('name')}`;
  const body = [
    `Name: ${form.get('name')}`,
    `Business / Company: ${form.get('business')}`,
    `Email: ${form.get('email')}`,
    `Phone: ${form.get('phone')}`,
    `What do you need?: ${form.get('need')}`,
    `Project description: ${form.get('description')}`,
  ].join('\n');
  const composeUrl = new URL(contactEmailComposeUrl);
  composeUrl.searchParams.set('su', subject);
  composeUrl.searchParams.set('body', body);
  window.open(composeUrl.toString(), '_blank', 'noopener,noreferrer');
}

export default function Contact() {
  return (
    <main className="ct">
      <section className="ct-hero" aria-labelledby="contact-title">
        <img className="ct-bg" src={contactHero} alt="" aria-hidden="true" />

        <div className="ct-wrap">
          {/* LEFT: intro + contact details */}
          <div className="ct-intro">
            <span className="ct-eyebrow"><i /> GET IN TOUCH</span>
            <h2 id="contact-title">
              Let&apos;s Build Your Brand <span>Together</span>
            </h2>
            <p className="ct-lead">
              Have a project in mind? Let&apos;s explore how we can help your business grow.
            </p>

            <ul className="ct-info" aria-label="Contact details">
              <li>
                <a href="tel:+917710979446">
                  <span className="ct-info__icon"><Phone aria-hidden="true" /></span>
                  <span className="ct-info__text">
                    <small>Call Us</small>
                    <strong>{contactPhone}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={contactEmailComposeUrl} target="_blank" rel="noopener noreferrer">
                  <span className="ct-info__icon"><Mail aria-hidden="true" /></span>
                  <span className="ct-info__text">
                    <small>Email Us</small>
                    <strong>{contactEmail}</strong>
                  </span>
                </a>
              </li>
              <li>
                <div>
                  <span className="ct-info__icon"><MapPin aria-hidden="true" /></span>
                  <span className="ct-info__text">
                    <small>Location</small>
                    <strong>Nashik, Maharashtra, India</strong>
                  </span>
                </div>
              </li>
            </ul>

            <nav className="ct-socials ct-socials--brand" aria-label="Social media">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                <span className="ct-social-badge ct-social-badge--ig" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" /></svg>
                </span>
                <span>Instagram</span>
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                <span className="ct-social-badge ct-social-badge--fb" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" /></svg>
                </span>
                <span>Facebook</span>
              </a>
              <a href="https://wa.me/917710979446" target="_blank" rel="noreferrer">
                <span className="ct-social-badge ct-social-badge--wa" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 4a8 8 0 0 0-6.9 12l-1 3.7 3.8-1A8 8 0 1 0 12 4Zm4.6 11.3c-.2.5-1.1 1-1.5 1.1-.4.1-.9.1-1.5-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.8-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.5.7 1.7.8 1.8.1.1.1.3 0 .4-.1.2-.2.3-.3.4-.1.1-.3.3-.4.4-.1.1-.2.3-.1.5.1.2.6 1 1.3 1.7.9.8 1.7 1.1 1.9 1.2.2.1.4.1.5-.1.2-.2.6-.7.8-.9.2-.2.3-.2.6-.1.2.1 1.5.7 1.8.8.3.1.4.2.5.3.1.2.1.7-.1 1.2Z" /></svg>
                </span>
                <span>WhatsApp</span>
              </a>
            </nav>
          </div>

          {/* RIGHT: dark consultation panel */}
          <form className="ct-form" onSubmit={requestConsultation}>
            <h3>Book a Free Consultation</h3>
            <p className="ct-form__sub">Tell us a little about your business and we'll get back to you.</p>

            <label className="visually-hidden" htmlFor="consultation-name">Your name</label>
            <input id="consultation-name" name="name" placeholder="Your Name" autoComplete="name" required />

            <label className="visually-hidden" htmlFor="consultation-business">Business or company name</label>
            <input id="consultation-business" name="business" placeholder="Business / Company Name" autoComplete="organization" />

            <div className="ct-form__row">
              <div>
                <label className="visually-hidden" htmlFor="consultation-email">Email address</label>
                <input id="consultation-email" name="email" type="email" placeholder="Email Address" autoComplete="email" required />
              </div>
              <div>
                <label className="visually-hidden" htmlFor="consultation-phone">Phone number</label>
                <input id="consultation-phone" name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" />
              </div>
            </div>

            <label className="visually-hidden" htmlFor="consultation-need">What do you need?</label>
            <select id="consultation-need" name="need" defaultValue="" required>
              <option value="" disabled>What do you need?</option>
              <option>Branding &amp; Creative Design</option>
              <option>Digital Marketing</option>
              <option>Performance Marketing</option>
              <option>Other</option>
            </select>

            <label className="visually-hidden" htmlFor="consultation-description">Project description</label>
            <textarea
              id="consultation-description"
              name="description"
              placeholder="Tell us about your project"
              rows="3"
            />

            <button type="submit">Send Message </button>
          </form>
        </div>
      </section>
    </main>
  );
}
