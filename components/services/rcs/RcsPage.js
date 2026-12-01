import ServiceLeadForm from '@/components/ui/ServiceLeadForm';
import FAQ from '@/components/services/whatsapp-chatbot/FAQ';
import RelatedServices from '@/components/ui/RelatedServices';
import Hero from './Hero';
import Capabilities from './Capabilities';
import Comparison from './Comparison';
import HowItWorks from './HowItWorks';
import Industries from './Industries';
import ExploreServices from './ExploreServices';
import ServiceBuyerGuide from '@/components/ui/ServiceBuyerGuide';

// Pricing and provider checklist (from /blogs/best-rcs-message-service-provider-in-india/).
const RCS_PRICING = {
  eyebrow: 'RCS PRICING',
  title: 'RCS messaging pricing in India (2026)',
  intro: 'RCS is priced by message format, volume and whether SMS fallback is bundled. It costs more per send than SMS, but higher read and click rates usually mean a lower cost per result — compare cost per conversion, not cost per message.',
  columns: ['Pricing model', 'How it works', 'Best for'],
  rows: [
    ['Per message', '₹0.35–₹0.80 per delivered message, by format (text, rich card, carousel)', 'Predictable monthly volumes'],
    ['Volume slabs', 'Rates step down automatically as volume grows', 'High-growth and seasonal senders'],
    ['Session based', '₹1.50–₹3.00 per 24-hour conversation window', 'Chatbots and support conversations'],
    ['RCS + SMS fallback', 'RCS tried first; phones without RCS get SMS at standard SMS rates', 'Full-reach campaigns (most popular)'],
    ['Enterprise contract', 'Negotiated annual rates with SLAs', '10M+ messages a month'],
  ],
  note: 'Indicative 2026 ranges for India. Your rate depends on monthly volume, message format and use case.',
  ojiva: 'A transparent INR rate card for your volume and formats, with DLT-registered SMS fallback included so every number on your list is reached. Book a free demo to see your branded RCS message on your own phone and get your quote.',
};
const RCS_CHOOSE = {
  eyebrow: 'HOW TO CHOOSE',
  title: 'How to choose an RCS messaging provider in India',
  intro: 'Every RCS provider shows a nice rich-card demo. These checks show which one will actually deliver for your business.',
  items: [
    { title: 'Direct carrier coverage', check: 'Jio, Airtel and Vi all support RCS. Ask whether traffic goes directly to the carriers or through a chain of aggregators.', ojiva: 'Direct relationships with Jio, Airtel and Vodafone Idea.' },
    { title: 'Google verification handled', check: 'You need a Google-verified brand sender before you can send. Ask who does the registration and how long it takes.', ojiva: 'Our team manages Google RBM brand registration end to end — most registered Indian businesses are verified in 3–5 business days.' },
    { title: 'DLT-compliant SMS fallback', check: 'Phones without RCS should get the message as SMS, using DLT-registered templates under TRAI rules.', ojiva: 'DLT-registered fallback templates, with per-number RCS detection at send time.' },
    { title: 'Every message format', check: 'Check support for rich cards, carousels, suggested replies and actions — not just text with a logo.', ojiva: 'Rich cards, carousels, interactive buttons and suggested replies.' },
    { title: 'Analytics beyond “delivered”', check: 'You should see reads, button clicks and conversions, not only delivery counts.', ojiva: 'Per-button and per-card engagement with CRM-linked conversion tracking.' },
    { title: 'Transparent INR pricing and support', check: 'Ask for a written INR rate card and who you call when a campaign fails.', ojiva: 'INR rate card, plus RCS, SMS, WhatsApp, voice and OTP on one platform with an India-based team.' },
  ],
};
const RCS_GUIDES = [
  { href: '/blogs/best-rcs-message-service-provider-in-india/', label: 'Best RCS provider in India: full checklist' },
  { href: '/blogs/rcs-vs-sms-key-differences-and-which-is-better-for-business/', label: 'RCS vs SMS' },
  { href: '/blogs/what-is-rcs-messaging/', label: 'What is RCS messaging?' },
];

export default function RcsPageContent({ faqs }) {
  return (
    <>
      <Hero />
      <Capabilities />
      <Comparison />
      <HowItWorks />
      <ServiceBuyerGuide id="rcs-pricing" pricing={RCS_PRICING} choose={RCS_CHOOSE} guides={RCS_GUIDES} />
      <Industries />
      <ExploreServices />
      {faqs && <FAQ faqs={faqs} subtitle="Everything you need to know about RCS Business Messaging." />}
      <RelatedServices currentPath="/rcs" />
      <ServiceLeadForm
        id="get-started"
        source="rcs-service"
        eyebrow="RCS BUSINESS MESSAGING"
        heading="Upgrade Your SMS to Rich RCS"
        headingHighlight="Rich RCS"
        description="Google-verified business identity, rich cards, interactive buttons, and read receipts — all in the native Android message app. No app download needed."
        perks={[
          'Google-verified sender identity & branding',
          'Rich cards, carousels & interactive buttons',
          '94% read rate — 3× higher CTR than SMS',
          'Real-time delivery & read receipts',
          'No app download required for end users',
        ]}
        stats={[{ val: '94%', lbl: 'Read Rate' }, { val: '3×', lbl: 'Higher CTR' }, { val: '3–5 days', lbl: 'Verification' }]}
        formTitle="Get Free RCS Access & Pricing"
        formSubtitle="Google verification handled by us — usually 3–5 business days."
        formBadge="Google Verified · No App Needed · No lock-in"
        submitLabel="Get Started with RCS →"
      />
    </>
  );
}
