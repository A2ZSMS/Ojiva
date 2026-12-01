import LandingLeadForm from '@/components/landing/LandingLeadForm';
import { CHANNEL_SERVICES, THANK_YOU_SERVICE } from '@/lib/formConfig';
import './BlogInlineLead.css';

/**
 * BlogInlineLead — lead form placed mid-article in every blog post
 * (BlogRenderer inserts it). Organic readers could previously only reach
 * the team through the exit/scroll popup or a link to /book-demo.
 *
 * Copy follows the post's category and only repeats claims the site
 * already makes. Leads go through LandingLeadForm (TeleCRM + Web3Forms
 * email + welcome SMS) with source "blog-<slug>", so TeleCRM shows which
 * post produced each lead.
 */
const COPY = {
  'WhatsApp API': {
    service: 'WhatsApp Business API',
    title: 'Want the WhatsApp Business API for your business?',
    text: 'Most businesses go from enquiry to a live WhatsApp Business API setup within 48 hours. Book a free demo and see real pricing for your use case.',
  },
  'WhatsApp Chatbot': {
    service: 'WhatsApp Chatbot',
    title: 'Want a WhatsApp chatbot for your business?',
    text: 'See FAQs, lead capture and booking flows working on WhatsApp in a free demo. Most businesses go live within 48 hours.',
  },
  'Bulk SMS': {
    service: 'Bulk SMS',
    title: 'Need bulk SMS with DLT registration handled?',
    text: 'We register your entity, sender IDs and templates for you, then you send OTPs, alerts and offers from one dashboard.',
  },
  'RCS Messaging': {
    service: 'RCS Messaging',
    title: 'Want to try RCS messaging for your brand?',
    text: 'Book a free demo and see rich cards, carousels and your verified branding on your own phone, with SMS fallback for phones without RCS.',
  },
  'Voice Call': {
    service: 'Voice / IVR',
    title: 'Need bulk voice calls or an IVR?',
    text: 'Tell us your use case and our team will suggest the right voice setup, alongside SMS and WhatsApp on the same platform.',
  },
};
const DEFAULT_COPY = {
  service: '',
  title: 'Talk to our team about your messaging',
  text: 'Tell us what you want to send and our India-based team will suggest the right mix of SMS, WhatsApp, RCS and voice.',
};

export default function BlogInlineLead({ slug, category }) {
  const c = COPY[category] || DEFAULT_COPY;
  return (
    <aside className="blog-inline-lead" aria-label="Talk to Ojiva AI">
      <div className="blog-inline-lead__head">
        <p className="blog-inline-lead__eyebrow">FREE DEMO</p>
        <p className="blog-inline-lead__title">{c.title}</p>
        <p className="blog-inline-lead__text">{c.text}</p>
      </div>
      <LandingLeadForm
        source={`blog-${slug}`}
        title="Book a free demo"
        subtitle="Takes 30 seconds · Our team will call you back"
        submitLabel="Book My Free Demo →"
        thankYouUrl={THANK_YOU_SERVICE}
        services={CHANNEL_SERVICES}
        initialService={c.service}
        urgency={false}
        formLabel="Request a demo from Ojiva AI"
      />
    </aside>
  );
}
