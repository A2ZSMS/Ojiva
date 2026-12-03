'use client';

/* The lead popup window (loaded only when the popup is about to open — see
   LeadPopup.js). Redesigned Dec 2026 to a single card:

   - Gradient header with an icon, title, one-line promise and a close button.
   - Fields with leading icons, two per row on desktop: name, email, mobile,
     company, then service (pre-selected from the page), message and a consent
     tick box. Name, mobile, service and consent are required; email, company
     and message are optional so the form stays quick to finish.
   - Desktop: centred modal over a dim backdrop. Phones: the same card as a
     bottom sheet that scrolls inside itself.
   - After a successful submit a short "thank you" state plays, then the
     visitor goes to the thank-you page (that page is what counts the
     Google Ads / GA4 conversion, so the redirect must stay).

   The lead goes through lib/popupLead.js (SMS → TeleCRM → Web3Forms email).
   No pricing wording on purpose — the site does not advertise pricing. */

import { useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { THANK_YOU_SERVICE } from '@/lib/formConfig';
import { mobileProblem, nameProblem } from '@/lib/leadChecks';
import { submitPopupLead } from '@/lib/popupLead';
import { trackEvent, trackFormError } from '@/lib/formTracking';
import { GOOGLE_RATING } from '@/components/landing/proof';
import styles from './LeadPopup.module.css';

// `crm` is the label stored in TeleCRM — unchanged from earlier popups, so
// existing CRM reports and filters keep working.
const POPUP_SERVICES = [
  { value: 'whatsapp-api',     label: 'WhatsApp Business API', crm: 'WhatsApp Business API' },
  { value: 'bulk-sms',         label: 'Bulk SMS',              crm: 'Bulk SMS' },
  { value: 'rcs',              label: 'RCS Messaging',         crm: 'RCS Messaging' },
  { value: 'otp',              label: 'OTP (SMS / WhatsApp)',  crm: 'OTP SMS' },
  { value: 'voice',            label: 'Voice / IVR',           crm: 'Voice / IVR' },
  { value: 'whatsapp-chatbot', label: 'WhatsApp Chatbot',      crm: 'WhatsApp Chatbot' },
  { value: 'not-sure',         label: 'Not sure yet — advise me', crm: 'Not sure yet' },
];

// What every lead gets — the free guide is delivered on the thank-you page
// (components/ui/StarterKitCard.js).
const PERKS = ['Live demo on your phone', 'DLT setup handled', 'Quote for your volume'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUCCESS_MS = 1500;   // how long the "thank you" state shows before moving on

/* Small inline icons (no extra icon font weight in the popup chunk). */
const Icon = {
  send:  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />,
  user:  <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>,
  mail:  <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />,
  org:   <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" /></>,
  grid:  <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
};
const Svg = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{Icon[name]}</svg>
);

export default function LeadPopupPanel({ desktop, trigger, source, defaultService = '', onClose, onDone }) {
  const router  = useRouter();
  const id      = useId();
  const cardRef = useRef(null);
  const nameRef = useRef(null);
  const [f, setF] = useState({ name: '', email: '', phone: '', company: '', service: defaultService, message: '', agree: false });
  const [errors,   setErrors]   = useState({});
  const [status,   setStatus]   = useState('idle');   // idle | sending | success | test
  const [apiError, setApiError] = useState('');
  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: '' }));
  };

  // Esc closes; desktop focuses the first field (on phones that would pop
  // the keyboard over the page) and keeps Tab inside the dialog; Intercom's
  // bubble is hidden while open.
  useEffect(() => {
    if (desktop) nameRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('ojv-popup-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('ojv-popup-open');
    };
  }, [desktop, onClose]);

  // After the thank-you state: go to the thank-you page (live site), or show
  // the "nothing was sent" note (localhost test run).
  const liveRef = useRef(false);
  useEffect(() => {
    if (status !== 'success') return undefined;
    const timer = setTimeout(() => {
      if (liveRef.current) { onClose(); router.push(THANK_YOU_SERVICE); }
      else setStatus('test');
    }, SUCCESS_MS);
    return () => clearTimeout(timer);
  }, [status, onClose, router]);

  const phoneValid = !mobileProblem(f.phone);

  async function submit(e) {
    e.preventDefault();
    if (status !== 'idle') return;
    const errs = {};
    const nameErr = nameProblem(f.name);
    if (nameErr) errs.name = nameErr === 'Required.' ? 'Please enter your name.' : nameErr;
    if (f.email.trim() && !EMAIL_RE.test(f.email.trim())) errs.email = 'Please enter a valid email.';
    const phoneErr = mobileProblem(f.phone);
    if (phoneErr) errs.phone = phoneErr === 'Required.' ? 'Enter a 10-digit mobile number.' : phoneErr;
    if (!f.service) errs.service = 'Please choose a service.';
    if (!f.agree) errs.agree = 'Please tick the box to continue.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      trackFormError(source, Object.keys(errs));
      cardRef.current?.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    setStatus('sending'); setApiError('');
    const serviceLabel = POPUP_SERVICES.find((s) => s.value === f.service)?.crm || '';
    const res = await submitPopupLead({
      name: f.name, phone: f.phone, email: f.email, company: f.company, message: f.message,
      service: f.service, serviceLabel, source,
    });
    if (!res.ok) { setStatus('idle'); setApiError(res.error); return; }
    trackEvent('popup_submit', { popup_trigger: trigger, form_name: source });
    onDone();
    liveRef.current = !res.test;
    setStatus('success');
  }

  const sending   = status === 'sending';
  const title     = trigger === 'exit_intent' ? 'Before you go — grab your free guide' : 'Get a Free Demo + Free Guide';
  const firstName = f.name.trim().split(/\s+/)[0] || '';
  const errId = (k) => (errors[k] ? `${id}-${k}-err` : undefined);
  const cls = (k, extra = '') => `${styles.control}${errors[k] ? ` ${styles.invalid}` : ''}${extra}`;

  return (
    <div className={`${styles.backdrop}${desktop ? '' : ` ${styles.sheetMode}`}`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={cardRef} className={styles.card} role="dialog" aria-modal="true"
        aria-labelledby={`${id}-title`} aria-describedby={`${id}-sub`}>

        {/* ── Header ── */}
        <header className={styles.head}>
          <span className={styles.handle} aria-hidden="true" />
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <span className={styles.headIcon}><Svg name="send" size={26} /></span>
          {status === 'success' ? (
            <>
              <h2 id={`${id}-title`} className={styles.title}>Thank you{firstName ? `, ${firstName}` : ''}!</h2>
              <p id={`${id}-sub`} className={styles.sub}>Your request is in. Your free guide is on the next page, and our team will call you shortly.</p>
            </>
          ) : status === 'test' ? (
            <>
              <h2 id={`${id}-title`} className={styles.title}>Test only — nothing was sent</h2>
              <p id={`${id}-sub`} className={styles.sub}>On localhost the popup creates no TeleCRM lead, SMS or email.</p>
            </>
          ) : (
            <>
              <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
              <p id={`${id}-sub`} className={styles.sub}>Book a free demo and get our India Business Messaging Starter Kit instantly. Our team calls you back, usually within 2 hours.</p>
            </>
          )}
        </header>

        {/* ── Body ── */}
        <div className={styles.body}>
          {status === 'success' && (
            <div className={styles.success} role="status" aria-live="polite">
              <span className={styles.tick} aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
              <p>Taking you to the next step…</p>
            </div>
          )}

          {status === 'test' && (
            <div className={styles.success}>
              <p>On the live site this lead goes to TeleCRM and the visitor lands on the thank-you page. The data it would send is in the browser console.</p>
              <button type="button" className={styles.submit} onClick={onClose}>Close</button>
            </div>
          )}

          {(status === 'idle' || status === 'sending') && (
            <>
            <div className={styles.offer}>
              <div className={styles.book} aria-hidden="true">
                <span>2026</span><strong>Starter<br />Kit</strong><em>PDF</em>
              </div>
              <div className={styles.offerText}>
                <p className={styles.offerTag}>FREE WITH YOUR DEMO</p>
                <p className={styles.offerTitle}>India Business Messaging Starter Kit 2026</p>
                <p className={styles.offerDesc}>DLT registration checklist, template rules, WhatsApp &amp; RCS basics and 12 ready-to-use message templates.</p>
              </div>
            </div>
            <ul className={styles.perks}>
              {PERKS.map((p) => <li key={p}><i className="bi bi-check-circle-fill" aria-hidden="true" />{p}</li>)}
            </ul>
            <form onSubmit={submit} noValidate aria-label="Request a free demo">
              <div className={styles.grid}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor={`${id}-name`}>Full Name <span className={styles.req}>*</span></label>
                  <div className={cls('name')}>
                    <Svg name="user" />
                    <input ref={nameRef} id={`${id}-name`} type="text" autoComplete="name" placeholder="Your full name"
                      value={f.name} onChange={set('name')} disabled={sending}
                      aria-invalid={!!errors.name} aria-describedby={errId('name')} />
                  </div>
                  {errors.name && <span id={errId('name')} className={styles.err}>{errors.name}</span>}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor={`${id}-email`}>Email Address <span className={styles.opt}>(optional)</span></label>
                  <div className={cls('email')}>
                    <Svg name="mail" />
                    <input id={`${id}-email`} type="email" autoComplete="email" inputMode="email" placeholder="you@company.com"
                      value={f.email} onChange={set('email')} disabled={sending}
                      aria-invalid={!!errors.email} aria-describedby={errId('email')} />
                  </div>
                  {errors.email && <span id={errId('email')} className={styles.err}>{errors.email}</span>}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor={`${id}-phone`}>Phone Number <span className={styles.req}>*</span></label>
                  <div className={cls('phone', phoneValid ? ` ${styles.valid}` : '')}>
                    <Svg name="phone" />
                    <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number"
                      value={f.phone} onChange={set('phone')} disabled={sending}
                      aria-invalid={!!errors.phone} aria-describedby={errId('phone')} />
                    {phoneValid && <i className={`bi bi-check-circle-fill ${styles.ok}`} role="img" aria-label="Valid number" />}
                  </div>
                  {errors.phone && <span id={errId('phone')} className={styles.err}>{errors.phone}</span>}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor={`${id}-company`}>Company Name <span className={styles.opt}>(optional)</span></label>
                  <div className={cls('company')}>
                    <Svg name="org" />
                    <input id={`${id}-company`} type="text" autoComplete="organization" placeholder="Your company name"
                      value={f.company} onChange={set('company')} disabled={sending} />
                  </div>
                </div>

                <div className={`${styles.field} ${styles.full}`}>
                  <label className={styles.label} htmlFor={`${id}-service`}>Service Interested In <span className={styles.req}>*</span></label>
                  <div className={cls('service', ` ${styles.selectWrap}`)}>
                    <Svg name="grid" />
                    <select id={`${id}-service`} value={f.service} onChange={set('service')} disabled={sending}
                      aria-invalid={!!errors.service} aria-describedby={errId('service')}>
                      <option value="">Choose a service</option>
                      {POPUP_SERVICES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </div>
                  {errors.service && <span id={errId('service')} className={styles.err}>{errors.service}</span>}
                </div>

                <div className={`${styles.field} ${styles.full}`}>
                  <label className={styles.label} htmlFor={`${id}-message`}>Your Message <span className={styles.opt}>(optional)</span></label>
                  <textarea id={`${id}-message`} className={styles.textarea} rows={3}
                    placeholder="Tell us more about your requirements…"
                    value={f.message} onChange={set('message')} disabled={sending} />
                </div>
              </div>

              <label className={`${styles.consent}${errors.agree ? ` ${styles.consentErr}` : ''}`} htmlFor={`${id}-agree`}>
                <input id={`${id}-agree`} type="checkbox" checked={f.agree} onChange={set('agree')} disabled={sending}
                  aria-invalid={!!errors.agree} aria-describedby={errId('agree')} />
                <span>
                  I agree to be contacted by Ojiva AI and accept the{' '}
                  <a href="/terms/" target="_blank" rel="noopener noreferrer">Terms</a> and{' '}
                  <a href="/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. <span className={styles.req}>*</span>
                </span>
              </label>
              {errors.agree && <span id={errId('agree')} className={styles.err}>{errors.agree}</span>}

              <button type="submit" className={styles.submit} disabled={sending}>
                {sending ? 'Sending…' : <>Get My Free Demo &amp; Guide <span aria-hidden="true">→</span></>}
              </button>
              {apiError && <p className={styles.apiError} role="alert">{apiError} <a href="tel:+918431086185">Call us</a>.</p>}
              <p className={styles.trust}>
                <a href={GOOGLE_RATING.url} target="_blank" rel="noopener noreferrer">
                  <span className={styles.stars} aria-hidden="true">★★★★★</span> {GOOGLE_RATING.rating} on Google · {GOOGLE_RATING.count} reviews
                </a>
                <span>No spam · No obligation</span>
              </p>
            </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
