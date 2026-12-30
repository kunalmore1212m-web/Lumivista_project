import { useEffect, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from 'lucide-react';

const contactEmail = 'rhitvikverma.1999@gmail.com';
const contactPhone = '+91 77109 79446';
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent('Enquiry from Lumivista website')}`;
const apiBaseUrl = String(import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const contactEndpoint = `${apiBaseUrl}/api/contact`;

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const submitLockRef = useRef(false);

  useEffect(() => {
    if (status?.type !== 'success') return undefined;

    const timeoutId = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || submitLockRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = {};
    const name = String(data.get('name') || '').trim();
    const business = String(data.get('business') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const need = String(data.get('need') || '').trim();
    const description = String(data.get('description') || '').trim();

    if (!name) nextErrors.name = 'Please enter your name.';
    else if (!/^[A-Za-z\u00C0-\u024F\s]+$/.test(name)) nextErrors.name = 'Name can only contain letters and spaces.';
    else if (name.replace(/\s+/g, '').length < 2) nextErrors.name = 'Please enter at least 2 letters.';
    else if (name.length > 60) nextErrors.name = 'Name must be 60 characters or fewer.';

    if (!business) nextErrors.business = 'Please enter your business / company name.';
    else if (business.length < 2) nextErrors.business = 'Business name must be at least 2 characters.';
    else if (business.length > 100) nextErrors.business = 'Business name must be 100 characters or fewer.';

    if (!email) nextErrors.email = 'Please enter your email address.';
    else if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.';

    if (!phone) nextErrors.phone = 'Please enter your phone number.';
    else if (!/^\d{10}$/.test(phone)) nextErrors.phone = 'Phone number must be exactly 10 digits.';

    if (!need) nextErrors.need = 'Please choose a service.';

    if (!description) nextErrors.description = 'Please tell us about your project.';
    else if (description.length > 1000) nextErrors.description = 'Message must be 1000 characters or fewer.';

    setErrors(nextErrors);
    setStatus(null);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.elements.namedItem(firstError)?.focus();
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          business,
          email,
          phone,
          need,
          description,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (
        !response.ok ||
        !result.ok ||
        result.adminSent === false ||
        result.userSent === false
      ) {
        if (result.errors && typeof result.errors === 'object') {
          setErrors(result.errors);
          const firstServerError = Object.keys(result.errors)[0];
          if (firstServerError) {
            form.elements.namedItem(firstServerError)?.focus();
          }
        }
        setStatus({
          type: 'error',
          message:
            result.message ||
            'Could not send your message right now. Please try again or email us directly.',
        });
        return;
      }

      form.reset();
      setErrors({});
      setStatus({
        type: 'success',
        message:
          result.message ||
          "Thank you! Your consultation request has been sent. We'll get back to you soon.",
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not reach the email server. Please check your connection and try again.',
      });
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  }

  const clearError = (field) => {
    setErrors((current) => ({ ...current, [field]: '' }));
    if (status?.type === 'error') setStatus(null);
  };

  return (
    <main className="ct">
      <section className="ct-hero" aria-labelledby="contact-title">
        <div className="ct-wrap">
          <svg className="ct-panel-shape ct-panel-shape--desktop" viewBox="0 0 1100 680" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="contactTeal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1AAFC4" />
                <stop offset="100%" stopColor="#007A9C" />
              </linearGradient>
            </defs>
            <path d="M0 0H575C570 175 492 425 325 680H0Z" fill="url(#contactTeal)" />
            <path d="M0 94C190 24 360 151 561 70M0 177C190 103 357 219 540 151M0 507C133 450 237 508 374 470" fill="none" stroke="white" strokeOpacity=".11" strokeWidth="3" />
          </svg>
          <svg className="ct-panel-shape ct-panel-shape--mobile" viewBox="0 0 390 680" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="contactTealMobile" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1AAFC4" />
                <stop offset="100%" stopColor="#007A9C" />
              </linearGradient>
            </defs>
            <path d="M0 0H390V390C315 416 229 426 0 398Z" fill="url(#contactTealMobile)" />
            <path d="M0 100C115 50 228 126 390 70M0 186C126 130 250 210 390 151" fill="none" stroke="white" strokeOpacity=".12" strokeWidth="3" />
          </svg>

          <div className="ct-intro">
            <span className="services-hero__eyebrow"><i /> GET IN TOUCH</span>
            <h2 id="contact-title">Let&apos;s Build Your<br />Brand <span>Together</span></h2>
            <p className="ct-lead">Have a project in mind? Let&apos;s explore how we can help your business grow.</p>

            <ul className="ct-info" aria-label="Contact details">
              <li>
                <a href="tel:+917710979446">
                  <span className="ct-info__icon"><Phone aria-hidden="true" /></span>
                  <span className="ct-info__text"><small>CALL US</small><strong>{contactPhone}</strong></span>
                </a>
              </li>
              <li>
                <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">
                  <span className="ct-info__icon"><Mail aria-hidden="true" /></span>
                  <span className="ct-info__text"><small>EMAIL US</small><strong>{contactEmail}</strong></span>
                </a>
              </li>
              <li>
                <div>
                  <span className="ct-info__icon"><MapPin aria-hidden="true" /></span>
                  <span className="ct-info__text"><small>LOCATION</small><strong>Nashik, Maharashtra, India</strong></span>
                </div>
              </li>
            </ul>

            <nav className="ct-socials ct-socials--brand" aria-label="Social media">
              <a className="ct-socials__instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" /></svg><span>Instagram</span></a>
              <a className="ct-socials__facebook" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" /></svg><span>Facebook</span></a>
              <a className="ct-socials__whatsapp" href="https://wa.me/917710979446" target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4a8 8 0 0 0-6.9 12l-1 3.7 3.8-1A8 8 0 1 0 12 4Zm4.6 11.3c-.2.5-1.1 1-1.5 1.1-.4.1-.9.1-1.5-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.8-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.5.7 1.7.8 1.8.1.1.1.3 0 .4-.1.2-.2.3-.3.4-.1.1-.3.3-.4.4-.1.1-.2.3-.1.5.1.2.6 1 1.3 1.7.9.8 1.7 1.1 1.9 1.2.2.1.4.1.5-.1.2-.2.6-.7.8-.9.2-.2.3-.2.6-.1.2.1 1.5.7 1.8.8.3.1.4.2.5.3.1.2.1.7-.1 1.2Z" /></svg><span>WhatsApp</span></a>
            </nav>
          </div>

          <form className="ct-form" onSubmit={handleSubmit} noValidate>
            <h3>Book a Free Consultation</h3>
            <p className="ct-form__sub">Tell us a little about your business and we&apos;ll get back to you.</p>

            <div className="ct-field">
              <UserRound aria-hidden="true" />
              <label className="visually-hidden" htmlFor="consultation-name">Your Name</label>
              <input
                id="consultation-name"
                name="name"
                type="text"
                placeholder="Your Name"
                autoComplete="name"
                minLength={2}
                maxLength={60}
                pattern="[A-Za-z\u00C0-\u024F\s]+"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'consultation-name-error' : undefined}
                onChange={(event) => {
                  event.target.value = event.target.value.replace(/[^A-Za-z\u00C0-\u024F\s]/g, '');
                  clearError('name');
                }}
              />
              {errors.name && <span className="ct-field__error" id="consultation-name-error" role="alert">{errors.name}</span>}
            </div>

            <div className="ct-field">
              <BriefcaseBusiness aria-hidden="true" />
              <label className="visually-hidden" htmlFor="consultation-business">Business / Company Name</label>
              <input
                id="consultation-business"
                name="business"
                type="text"
                placeholder="Business / Company Name"
                autoComplete="organization"
                minLength={2}
                maxLength={100}
                required
                aria-invalid={Boolean(errors.business)}
                aria-describedby={errors.business ? 'consultation-business-error' : undefined}
                onChange={() => clearError('business')}
              />
              {errors.business && <span className="ct-field__error" id="consultation-business-error" role="alert">{errors.business}</span>}
            </div>

            <div className="ct-form__row">
              <div className="ct-field">
                <Mail aria-hidden="true" />
                <label className="visually-hidden" htmlFor="consultation-email">Email Address</label>
                <input id="consultation-email" name="email" type="email" placeholder="Email Address" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'consultation-email-error' : undefined} onChange={() => clearError('email')} />
                {errors.email && <span className="ct-field__error" id="consultation-email-error" role="alert">{errors.email}</span>}
              </div>
              <div className="ct-field">
                <Phone aria-hidden="true" />
                <label className="visually-hidden" htmlFor="consultation-phone">Phone Number</label>
                <input
                  id="consultation-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Phone Number"
                  autoComplete="tel"
                  maxLength={10}
                  pattern="\d{10}"
                  required
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'consultation-phone-error' : undefined}
                  onChange={(event) => {
                    event.target.value = event.target.value.replace(/\D/g, '').slice(0, 10);
                    clearError('phone');
                  }}
                />
                {errors.phone && <span className="ct-field__error" id="consultation-phone-error" role="alert">{errors.phone}</span>}
              </div>
            </div>

            <div className="ct-field ct-field--select">
              <label className="visually-hidden" htmlFor="consultation-need">What do you need?</label>
              <select id="consultation-need" name="need" defaultValue="" required aria-invalid={Boolean(errors.need)} aria-describedby={errors.need ? 'consultation-need-error' : undefined} onChange={() => clearError('need')}>
                <option value="" disabled>What do you need?</option>
                <option>Branding</option>
                <option>Website Design</option>
                <option>Social Media Marketing</option>
                <option>SEO</option>
                <option>Other</option>
              </select>
              {errors.need && <span className="ct-field__error" id="consultation-need-error" role="alert">{errors.need}</span>}
            </div>

            <div className="ct-field ct-field--textarea">
              <label className="visually-hidden" htmlFor="consultation-description">Tell us about your project</label>
              <textarea id="consultation-description" name="description" placeholder="Tell us about your project" rows="3" maxLength={1000} required aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? 'consultation-description-error' : undefined} onChange={() => clearError('description')} />
              {errors.description && <span className="ct-field__error" id="consultation-description-error" role="alert">{errors.description}</span>}
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
            </button>

            {status && (
              <p
                className={`ct-form__status ct-form__status--${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
