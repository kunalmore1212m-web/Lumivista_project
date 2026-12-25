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
            <h1 id="contact-title">
              Let's Build<br />Your Brand <span>Together</span>
            </h1>
            <p className="ct-lead">
              Have a project in mind? Let's explore how we can help your business grow. Let's talk.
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

            <nav className="ct-socials" aria-label="Social media">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg className="ct-socials__fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" /></svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg className="ct-socials__stroke" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="ct-socials__dot" cx="17.5" cy="6.5" r=".8" /></svg>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg className="ct-socials__stroke" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5.5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 10v9" /></svg>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <svg className="ct-socials__fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12.1 7.56c0 .35.04.69.11 1.02A12.94 12.94 0 0 1 3.1 4.01a4.48 4.48 0 0 0 1.39 5.98 4.41 4.41 0 0 1-2.03-.56v.06a4.49 4.49 0 0 0 3.6 4.4 4.52 4.52 0 0 1-2.02.08 4.49 4.49 0 0 0 4.19 3.12A9 9 0 0 1 1.6 19.02a12.7 12.7 0 0 0 6.88 2.02c8.25 0 12.76-6.83 12.76-12.76l-.01-.58A9.1 9.1 0 0 0 23 3Z" /></svg>
              </a>
            </nav>
          </div>

          {/* RIGHT: dark consultation panel */}
          <form className="ct-form" onSubmit={requestConsultation}>
            <h2>Book a Free Consultation</h2>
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
              rows="4"
            />

            <button type="submit">Send Message </button>
          </form>
        </div>
      </section>
    </main>
  );
}
