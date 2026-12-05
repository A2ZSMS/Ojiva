'use client';

import { useState, useCallback, useEffect, useId, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { WEB3_ACCESS_KEY, THANK_YOU_LANDING, TEST_MODE_SMS_ONLY } from '@/lib/formConfig';
import { sendLeadSms, normalizeIndianMobile } from '@/lib/sms';
import { trackFormError } from '@/lib/formTracking';
import { getAttribution, fireOpenAiLeadCreated } from '@/lib/attribution';
import { fireTeleCRM } from '@/lib/telecrm';
import { mobileProblem, nameProblem } from '@/lib/leadChecks';

/* ─── Config ──────────────────────────────────────────────── */
const WEB3_KEY  = WEB3_ACCESS_KEY;
const THANK_YOU = THANK_YOU_LANDING;
// Hidden spam-trap input. Deliberately meaningless name: words like "website",
// "url" or "company" get filled by browser autofill and password managers.
const TRAP_FIELD = 'ojv_hp_note';

const DEFAULT_SERVICES = [
  { value: '',               label: 'Select a service' },
  { value: 'whatsapp-api',   label: 'WhatsApp Business API' },
  { value: 'chatbot',        label: 'WhatsApp Chatbot' },
  { value: 'api-chatbot',    label: 'API + Chatbot Combo' },
  { value: 'bulk-messaging', label: 'Bulk Messaging Only' },
  { value: 'other',          label: 'Other' },
];

const ACTIVITY = [
  { name: 'Priya', city: 'Mumbai',    ago: '4 min ago'  },
  { name: 'Rahul', city: 'Delhi',     ago: '9 min ago'  },
  { name: 'Sneha', city: 'Bangalore', ago: '14 min ago' },
  { name: 'Amit',  city: 'Hyderabad', ago: '18 min ago' },
  { name: 'Kavya', city: 'Chennai',   ago: '23 min ago' },
];

/* ─── Validators ───────────────────────────────────────────── */
// Basic checks only: every extra rule here costs real leads. Name and mobile
// also reject obvious fakes (lib/leadChecks.js, Dec 2026). Name, mobile
// and service are required; email is checked only when typed. The mobile
// accepts +91 / 0 / spaces and is stored as 10 digits.
const RULES = {
  name:    v => nameProblem(v),
  email:   v => v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'Check your email, or leave it blank.' : '',
  phone:   v => mobileProblem(v),
  service: v => !v         ? 'Please select a service.' : '',
  company: v => companyError(v),
};

// Company name (only when a page sets requireCompany). Light check for lead
// quality: blocks placeholder junk, never real names. Short names like "HP",
// "3M" or "TVS" pass; so do individuals who type their own name.
const JUNK_COMPANY = new Set(['na', 'n/a', 'n.a', 'nil', 'none', 'no', 'nothing', 'null', 'test', 'testing', 'abc', 'xyz', 'asdf', 'qwerty', 'company', 'business', 'my company', 'company name', 'no company', 'not applicable', 'dont know', "don't know", '-', '.']);
function companyError(v) {
  const t = v.trim().replace(/\s+/g, ' ');
  if (!t) return 'Required.';
  if (t.length < 2) return 'Enter your business name.';
  if (!/\p{L}/u.test(t)) return 'Enter your business name.';         // digits/symbols only
  if (/^(.)\1+$/i.test(t.replace(/\s/g, ''))) return 'Enter your business name.'; // "aaaa"
  if (JUNK_COMPANY.has(t.toLowerCase())) return 'Enter your business name, or your own name if you work independently.';
  return '';
}

function validateAll(f) {
  const e = {};
  Object.keys(RULES).forEach(k => { e[k] = RULES[k](f[k]); });
  return e;
}

const REQUIRED  = ['name', 'phone', 'service'];
const EMPTY_ERR = { name:'', email:'', phone:'', service:'', company:'' };

/* ─── Countdown ─────────────────────────────────────────────── */
function useCountdown(enabled = true) {
  const [secs, setSecs] = useState(23 * 3600 + 44 * 60 + 6);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => setSecs(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [enabled]);
  const h = String(Math.floor(secs / 3600)).padStart(2, '0');
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

/* ─── Activity feed ─────────────────────────────────────────── */
function useActivity(enabled = true) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => setIdx(i => (i + 1) % ACTIVITY.length), 6000);
    return () => clearInterval(t);
  }, [enabled]);
  return ACTIVITY[idx];
}

/* ─── Reusable input/select with left icon ───────────────────── */
function IField({ icon, error, valid, ...props }) {
  return (
    <div className={`llf-iw${error ? ' err' : valid ? ' ok' : ''}`}>
      <i className={`bi ${icon} llf-ii`} />
      <input className="llf-fi" {...props} />
      {valid && <i className="bi bi-check-lg llf-ok" />}
    </div>
  );
}

function ISelect({ icon, error, valid, children, ...props }) {
  return (
    <div className={`llf-iw${error ? ' err' : valid ? ' ok' : ''}`}>
      <i className={`bi ${icon} llf-ii`} />
      <select className="llf-fs" {...props}>{children}</select>
    </div>
  );
}

/* ─── Component ──────────────────────────────────────────────── */
export default function LandingLeadForm({
  source        = 'whatsapp-api',
  title         = 'Book a Demo & Get Pricing',
  subtitle      = '30 seconds · Expert contacts you within 2 hours',
  submitLabel   = 'Book My Demo & Get Pricing →',
  thankYouUrl   = THANK_YOU,
  spotsLeft     = 3,
  services      = DEFAULT_SERVICES,  /* null hides the service question (the page already says what it is) */
  defaultService = '',               /* service sent to the CRM when the question is hidden */
  requireEmail   = false,            /* email required only on pages that opt in */
  requireCompany = false,            /* company name required + light junk check */
  serviceLabel  = 'Service',
  messageLabel  = 'Message',
  volumeOptions = null,
  volumeLabel   = 'Monthly SMS Requirement',
  scarcityText  = null,
  agreeBrand    = 'Ojiva AI',
  accentColor   = null,  /* When set, overrides the default green of the countdown bar + submit button */
  compact       = false,
  introLabel    = 'YOUR BUSINESS. YOUR WALKTHROUGH.',
  nextStepText  = 'Our team contacts you to discuss your use case and arrange your demo.',
  formLabel     = 'Request a WhatsApp Business API demo',
  urgency       = true,  /* false hides the countdown, "slots left" strip and activity ticker (full card only) */
  initialService = '',   /* pre-selects the service question */
  shortForm      = false, /* compact card only: hide optional company + email so Submit fits on the first phone screen */
}) {
  const router    = useRouter();
  const countdown = useCountdown(!compact && urgency);
  const activity  = useActivity(!compact && urgency);
  const formId = useId();
  const formRef = useRef(null);
  const inFlight = useRef(false);
  const askService = Array.isArray(services) && services.length > 0;
  const fieldError = useCallback((key, value) => {
    if (key === 'service' && !askService) return '';
    if (key === 'company' && !requireCompany) return '';
    if (key === 'email' && requireEmail) {
      if (!value.trim()) return 'Required.';
      return RULES.email(value) ? 'Enter a valid email address.' : '';
    }
    return RULES[key](value);
  }, [askService, requireCompany, requireEmail]);

  const [form,         setForm]         = useState({ name:'', email:'', phone:'', company:'', service:initialService, message:'' });
  const [volume,       setVolume]       = useState('');
  const [errors,       setErrors]       = useState(EMPTY_ERR);
  const [touched,      setTouched]      = useState({});
  const [submitting,   setSubmitting]   = useState(false);
  const [apiError,     setApiError]     = useState('');
  const [trapped,      setTrapped]      = useState(false);
  // Spam trap switched OFF (Nov 19, 2026): after it went live on Nov 17 the
  // WhatsApp landing recorded form starts but zero completed leads. Lead flow
  // matters more than spam filtering; re-enable only after a real-device test.
  const hasTrap = false;

  const completePct = Math.round(
    (REQUIRED.filter(k => form[k] && !RULES[k](form[k])).length / REQUIRED.length) * 100
  );

  const handleChange = useCallback((k) => (e) => {
    const val = e.target.value;
    setForm(p => ({ ...p, [k]: val }));
    if (touched[k] && RULES[k]) setErrors(p => ({ ...p, [k]: fieldError(k, val) }));
  }, [touched, fieldError]);

  const handleBlur = useCallback((k) => () => {
    setTouched(p => ({ ...p, [k]: true }));
    if (RULES[k]) setErrors(p => ({ ...p, [k]: fieldError(k, form[k]) }));
  }, [form, fieldError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    // Spam trap: read the hidden field straight from the DOM (bots often fill
    // inputs without firing React change events).
    setTouched({ name:true, email:true, phone:true, service:true, company:true });
    const errs = validateAll(form);
    if (!askService) errs.service = '';
    if (!requireCompany) errs.company = '';
    if (requireEmail) errs.email = fieldError('email', form.email);
    setErrors(errs);

    const failed = Object.keys(errs).filter(key => errs[key]);
    if (failed.length) {
      trackFormError(source, failed);
      if (compact) {
        const input = formRef.current?.elements.namedItem(failed[0]);
        if (input) input.focus();
      }
      return;
    }

    const trapValue = hasTrap ? (formRef.current?.elements.namedItem(TRAP_FIELD)?.value || '').trim() : '';

    inFlight.current = true;
    setSubmitting(true); setApiError('');

    const payload = {
      name:    form.name.trim(),
      email:   form.email.trim().toLowerCase(),
      phone:   normalizeIndianMobile(form.phone),
      company: form.company.trim().replace(/\s+/g, ' '),
      service: askService ? form.service : defaultService,
      message: form.message.trim(),
      // `volume` is the field the Make scenario reads; `monthly_volume` kept for older mappings.
      ...(volumeOptions && volume ? { volume, monthly_volume: volume } : {}),
      source,
      submitted_at: new Date().toISOString(),
    };

    if (trapValue) {
      // Likely a bot, but autofill can occasionally fill hidden fields for a
      // real person. Never drop it silently: email it to the team flagged as
      // possible spam, skip CRM/SMS/Make, and do not open the thank-you page
      // (that page view is the Google Ads conversion).
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          signal: AbortSignal.timeout(15000),
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3_KEY, subject: `[Possible spam] Lead — ojiva.ai/${source}`, from_name: 'Ojiva AI Landing Page', redirect: 'false', ...payload, spam_trap: trapValue.slice(0, 200) }),
        });
      } catch { /* nothing else to do */ }
      setTrapped(true);
      setSubmitting(false);
      return;
    }

    try {
      const attr = getAttribution();
      // ── Welcome SMS — fire-and-forget ──────────────────────────────
      // Do NOT await this: awaiting the SMS blocked TeleCRM for up to
      // 20s if the gateway was slow, which lost real leads when users
      // tabbed away before the lead pipeline started. keepalive:true
      // on the fetch keeps it alive across the /thank-you redirect.
      const smsPromise = sendLeadSms({ name: payload.name, phone: payload.phone });
      smsPromise.then(r => { if (!r.ok) console.warn('[SMS] not sent:', r.error); });
      if (TEST_MODE_SMS_ONLY) {
        const smsResult = await smsPromise;
        // ⚠️ TESTING ONLY — set TEST_MODE_SMS_ONLY = false in lib/formConfig.js
        // to restore TeleCRM + OpenAI pixel + Web3Forms.
        // Deliberately does NOT redirect to the thank-you page: that page view
        // is what Google Ads counts as a conversion, and test runs must not.
        console.warn('[SMS test]', smsResult);
        window.alert(smsResult.ok
          ? `TEST OK — welcome SMS sent to ${smsResult.mobile}.\n\nOnly the SMS fired. No CRM lead, no email, no ad conversion.`
          : `TEST FAILED — ${smsResult.error}\n\nNothing else was sent. Check the console and the Network tab.`);
        inFlight.current = false;
        setSubmitting(false);
        return;
      }
      const crm = fireTeleCRM({
        name:        payload.name,
        phone:       payload.phone,
        email:       payload.email,
        company:     payload.company,
        service:     payload.service || 'General Enquiry',
        source:      source,
        message:     payload.message,
        volume:      volume,
        utmSource:   attr.utm_source,
        utmMedium:   attr.utm_medium,
        utmCampaign: attr.utm_campaign,
        utmTerm:     attr.utm_term,
        utmContent:  attr.utm_content,
        gclid:       attr.gclid,
        fbclid:      attr.fbclid,
        landingUrl:  attr._first_landing_url,
        referrerUrl: attr._first_referrer,
      });
      if (!compact) fireOpenAiLeadCreated();
      // TeleCRM and the Web3Forms email run in parallel; the lead counts as
      // sent (thank-you page = Google Ads conversion) if either succeeds.
      const [w, c] = await Promise.allSettled([
        fetch('https://api.web3forms.com/submit', {
          method:  'POST',
          ...(compact ? { signal: AbortSignal.timeout(15000) } : {}),
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body:    JSON.stringify({ access_key: WEB3_KEY, subject: `Lead — ojiva.ai/${source}`, from_name: 'Ojiva AI Landing Page', redirect: 'false', ...payload }),
        }).then(r => r.json()),
        crm,
      ]);
      if ((w.status === 'fulfilled' && w.value?.success) || (c.status === 'fulfilled' && c.value === true)) {
        if (compact) fireOpenAiLeadCreated();
        router.push(thankYouUrl);
      } else {
        inFlight.current = false;
        setApiError('Something went wrong. Please try again or call us.');
        setSubmitting(false);
      }
    } catch {
      inFlight.current = false;
      setApiError('Network error. Please try again.');
      setSubmitting(false);
    }
  };

  const isErr = k => !!touched[k] && !!errors[k];
  const isOk  = k => !!touched[k] && !errors[k] && !!form[k];

  if (compact) {
    const input = (key, label, type, placeholder, autoComplete, required = true) => (
      <div className="wa-field">
        <label htmlFor={`${formId}-${key}`}>{label}<span aria-hidden="true">{required ? ' *' : ' (optional)'}</span></label>
        <input id={`${formId}-${key}`} name={key} type={type} placeholder={placeholder}
          autoComplete={autoComplete} required={required} disabled={submitting}
          {...(type === 'tel' ? { inputMode: 'tel' } : {})}
          value={form[key]} onChange={handleChange(key)} onBlur={handleBlur(key)}
          aria-invalid={isErr(key)} aria-describedby={isErr(key) ? `${formId}-${key}-error` : undefined} />
        {isErr(key) && <span id={`${formId}-${key}-error`} className="wa-error">{errors[key]}</span>}
      </div>
    );
    if (trapped) return (
      <div className="wa-enquiry" role="status"><div className="wa-form-intro"><span>{introLabel}</span><h2>Thank you.</h2><p>We have received your details. Our team will contact you soon.</p></div></div>
    );
    return (
      <form ref={formRef} className="wa-enquiry" onSubmit={handleSubmit} noValidate aria-label={formLabel} aria-busy={submitting}>
        {hasTrap && <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}><label htmlFor={`${formId}-${TRAP_FIELD}`}>Leave this field empty</label><input id={`${formId}-${TRAP_FIELD}`} type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" data-form-type="other" defaultValue="" /></div>}
        <div className="wa-form-intro">{!shortForm && <span>{introLabel}</span>}<h2>{title}</h2>{!shortForm && <p>{subtitle}</p>}</div>
        <div className="wa-field-row">
          {input('name', 'Your name', 'text', 'Full name', 'name')}
          {input('phone', 'Mobile number', 'tel', '10-digit mobile number', 'tel')}
        </div>
        {askService ? <div className={volumeOptions ? 'wa-field-row' : 'wa-field-stack'}>
          {input('email', 'Email address', 'email', 'you@company.com', 'email', requireEmail)}
          {input('company', 'Company name', 'text', 'Your business name', 'organization', requireCompany)}
        </div> : (!shortForm || requireCompany) && input('company', 'Company name', 'text', 'Your business name', 'organization', requireCompany)}
        {!askService && requireEmail && input('email', 'Email address', 'email', 'you@company.com', 'email', true)}
        <div className={volumeOptions && askService ? 'wa-field-row' : undefined}>
        {askService && <div className="wa-field"><label htmlFor={`${formId}-service`}>{serviceLabel} <span aria-hidden="true">*</span></label>
          <select id={`${formId}-service`} name="service" required disabled={submitting} value={form.service} onChange={handleChange('service')} onBlur={handleBlur('service')} aria-invalid={isErr('service')} aria-describedby={isErr('service') ? `${formId}-service-error` : undefined}>
            {services.map(service => <option key={service.value} value={service.value}>{service.label}</option>)}
          </select>
          {isErr('service') && <span id={`${formId}-service-error`} className="wa-error">{errors.service}</span>}
        </div>}
        {volumeOptions && !shortForm && <div className="wa-field"><label htmlFor={`${formId}-volume`}>{volumeLabel} <span aria-hidden="true">(optional)</span></label>
          <select id={`${formId}-volume`} name="monthly_volume" disabled={submitting} value={volume} onChange={event => setVolume(event.target.value)}>
            {volumeOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>}
        </div>
        {!askService && !requireEmail && !shortForm && input('email', 'Email address', 'email', 'you@company.com', 'email', requireEmail)}
        {!shortForm && <details className="wa-extra"><summary>Add your requirements <span>(optional)</span></summary>
          <div className="wa-field"><label htmlFor={`${formId}-message`}>Anything we should know?</label><textarea id={`${formId}-message`} name="message" rows={2} disabled={submitting} value={form.message} onChange={handleChange('message')} placeholder="Your use case, team size or monthly volume" /></div>
        </details>}
        <button type="submit" className="wa-submit" disabled={submitting}>{submitting ? 'Sending your request…' : submitLabel}</button>
        <p className="wa-consent">By submitting, you agree to the <a href="/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="/terms/" target="_blank" rel="noopener noreferrer">Terms</a>, and to be contacted by {agreeBrand}.</p>
        {apiError && <p className="wa-error" role="alert">{apiError} <a href="tel:+918431086185">Call our team</a>.</p>}
        <p className="wa-next-step">What happens next? {nextStepText}</p>
      </form>
    );
  }

  return (
    <div className="llf-card">

      {urgency && <>
      {/* ── 1. Dark countdown bar (green default; override via accentColor) ── */}
      <div
        className="llf-bar-countdown"
        style={accentColor ? { background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}dd 100%)` } : undefined}
      >
        <i className="bi bi-clock-fill" />
        <span className="llf-bar-label">Offer expires in</span>
        <span className="llf-bar-timer">{countdown}</span>
      </div>

      {/* ── 2. Amber scarcity strip ── */}
      <div className="llf-bar-scarcity">
        <span className="llf-dot llf-dot--amber" />
        {scarcityText
          ? scarcityText
          : <>Only <strong>{spotsLeft} setup slots available this month</strong> — secure yours before they&apos;re gone</>
        }
      </div>

      </>}

      {/* ── 3. Green response strip ── */}
      <div className="llf-bar-response">
        <span className="llf-dot llf-dot--green" />
        Average response time:&nbsp;<strong>under 2 hours</strong>
      </div>

      {/* ── 4. Title ── */}
      <div className="llf-body-head">
        <h3 className="llf-title">{title}</h3>
        <p className="llf-sub">{subtitle}</p>
        {completePct > 0 && (
          <div className="llf-prog">
            <div className="llf-prog-fill" style={{ width: `${completePct}%` }} />
            <span className="llf-prog-pct">{completePct}% complete</span>
          </div>
        )}
      </div>

      {/* ── 5. Form ── */}
      <form onSubmit={handleSubmit} noValidate className="llf-form">

        {/* Full Name */}
        <div className="llf-field">
          <label className="llf-label" htmlFor={`${formId}-name`}>Full Name <span className="llf-req">*</span></label>
          <IField icon="bi-person" id={`${formId}-name`} placeholder="Your Full Name" type="text" autoComplete="name"
            disabled={submitting} value={form.name}
            onChange={handleChange('name')} onBlur={handleBlur('name')}
            error={isErr('name')} valid={isOk('name')} />
          {isErr('name') && <span className="llf-err">{errors.name}</span>}
        </div>

        {/* Email + Phone */}
        <div className="llf-row">
          <div className="llf-field">
            <label className="llf-label" htmlFor={`${formId}-email`}>Email <span className="llf-opt">(optional)</span></label>
            <IField icon="bi-envelope" id={`${formId}-email`} placeholder="you@company.com" type="email" autoComplete="email"
              disabled={submitting} value={form.email}
              onChange={handleChange('email')} onBlur={handleBlur('email')}
              error={isErr('email')} valid={isOk('email')} />
            {isErr('email') && <span className="llf-err">{errors.email}</span>}
          </div>
          <div className="llf-field">
            <label className="llf-label" htmlFor={`${formId}-phone`}>Mobile <span className="llf-req">*</span></label>
            <IField icon="bi-telephone" id={`${formId}-phone`} placeholder="10-digit mobile number" type="tel" autoComplete="tel" inputMode="tel"
              disabled={submitting} value={form.phone}
              onChange={handleChange('phone')} onBlur={handleBlur('phone')}
              error={isErr('phone')} valid={isOk('phone')} />
            {isErr('phone') && <span className="llf-err">{errors.phone}</span>}
          </div>
        </div>

        {/* Company + Service */}
        <div className="llf-row">
          <div className="llf-field">
            <label className="llf-label" htmlFor={`${formId}-company`}>Company Name <span className="llf-opt">(optional)</span></label>
            <IField icon="bi-building" id={`${formId}-company`} placeholder="Your Company Name" type="text" autoComplete="organization"
              disabled={submitting} value={form.company}
              onChange={handleChange('company')} />

          </div>
          {askService && <div className="llf-field">
            <label className="llf-label" htmlFor={`${formId}-service`}>{serviceLabel} <span className="llf-req">*</span></label>
            <ISelect icon="bi-grid" id={`${formId}-service`} disabled={submitting}
              value={form.service} onChange={handleChange('service')} onBlur={handleBlur('service')}
              error={isErr('service')} valid={isOk('service')}>
              {services.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </ISelect>
            {isErr('service') && <span className="llf-err">{errors.service}</span>}
          </div>}
        </div>

        {/* Monthly Volume (optional — only when volumeOptions prop provided) */}
        {volumeOptions && (
          <div className="llf-field">
            <label className="llf-label" htmlFor={`${formId}-volume`}>{volumeLabel} <span className="llf-opt">(optional)</span></label>
            <ISelect icon="bi-graph-up-arrow" id={`${formId}-volume`} disabled={submitting}
              value={volume} onChange={(e) => setVolume(e.target.value)}>
              {volumeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </ISelect>
          </div>
        )}

        {/* Message */}
        <div className="llf-field">
          <label className="llf-label" htmlFor={`${formId}-message`}>{messageLabel}</label>
          <textarea className="llf-ta" id={`${formId}-message`}
            placeholder="Tell us about your requirements…"
            rows={2} disabled={submitting}
            value={form.message} onChange={handleChange('message')} />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="llf-submit"
          disabled={submitting}
          style={accentColor ? {
            background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}dd 100%)`,
            borderColor: accentColor,
            boxShadow: `0 10px 28px ${accentColor}55`,
          } : undefined}
        >
          {submitting
            ? <><span className="spinner-border spinner-border-sm me-2" role="status" />Submitting…</>
            : submitLabel}
        </button>

        {/* Consent — shown, not a required tick box */}
        <p className="llf-ck-text">
          By submitting, you agree to the{' '}
          <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
          {' '}and{' '}
          <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
          , and to be contacted by {agreeBrand}.
        </p>

        {apiError && (
          <div className="llf-api-err">
            <i className="bi bi-exclamation-triangle me-1" />{apiError}{' '}
            <a href="tel:+918431086185">Call us</a>.
          </div>
        )}

      </form>

      {/* ── 6. Privacy note ── */}
      <p className="llf-privacy">
        <i className="bi bi-shield-lock-fill" />
        We never share your details. Your information is 100% secure.
      </p>

      {/* ── 7. Trust badges ── */}
      <div className="llf-trust">
        <span><i className="bi bi-shield-check" /> 256-bit SSL</span>
        <span><i className="bi bi-patch-check-fill" style={{ color:'#22c55e' }} /> Meta Partner</span>
        <span><i className="bi bi-lightning-charge-fill" style={{ color:'#f59e0b' }} /> Reply in 2 hrs</span>
      </div>

      {urgency && <>
      {/* ── 8. Activity feed ── */}
      <div className="llf-act">
        <span className="llf-dot llf-dot--green" />
        <span>
          <strong>{activity.name}</strong> from {activity.city} just booked a demo ·{' '}
          <span className="llf-act-ago">{activity.ago}</span>
        </span>
      </div>
      </>}

    </div>
  );
}
