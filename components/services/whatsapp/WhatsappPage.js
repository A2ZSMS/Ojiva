import ServiceLeadForm from '@/components/ui/ServiceLeadForm';
import FAQ from '@/components/services/whatsapp-chatbot/FAQ';
import RelatedServices from '@/components/ui/RelatedServices';
import Hero from './Hero';
import MessageTypes from './MessageTypes';
import PlatformFeatures from './PlatformFeatures';
import HowItWorks from './HowItWorks';
import Industries from './Industries';
import ExploreServices from './ExploreServices';
import ServiceBuyerGuide from '@/components/ui/ServiceBuyerGuide';

// Pricing and provider checklist (figures from /blogs/whatsapp-business-api-pricing-india/).
const WA_PRICING = {
  eyebrow: 'WHATSAPP BUSINESS API PRICING',
  title: 'WhatsApp Business API pricing in India (2026)',
  intro: 'Meta charges per delivered template message, and the rate depends on the message category. Your category mix decides the bill: marketing costs roughly 7–8× more than utility or authentication, and replies inside the 24-hour service window are free.',
  columns: ['Message category', 'Used for', 'Meta rate in India (2026)', 'Good to know'],
  rows: [
    ['Marketing', 'Offers, promotions, re-engagement', '~₹0.8631 per message', 'The expensive category — needs opt-in'],
    ['Utility', 'Order updates, payment reminders, receipts', '~₹0.115 per message', 'Free when sent inside an open service window'],
    ['Authentication', 'OTPs and verification codes', '~₹0.115 per message', 'Keep templates strictly to the code'],
    ['Service replies', 'Answers after the customer messages you', 'Free', 'Inside the 24-hour customer service window'],
  ],
  note: 'Meta’s published India rates for 2026, per delivered template message. Meta can revise them; always confirm the current rate card.',
  extras: [
    { title: 'Platform fee', text: 'Providers charge for the dashboard, broadcasts, chatbot and team inbox — commonly ₹999–₹5,000 a month in India.' },
    { title: 'Per-message markup', text: 'Many providers add 10–30% on top of Meta’s rate. Always ask whether a quote is Meta’s rate or marked up.' },
    { title: '18% GST', text: 'GST applies on top of message charges and platform fees.' },
  ],
  ojiva: 'Meta’s rates passed through without hidden per-message markup, billed in INR, with chatbots and the free service window set up to keep your cost per result low. You get a quote for your exact volume after a free demo.',
};
const WA_CHOOSE = {
  eyebrow: 'HOW TO CHOOSE',
  title: 'How to choose a WhatsApp Business API provider in India',
  intro: 'Every provider says “official partner, live in 24 hours”. These six checks show the real differences — use them on any shortlist, including us.',
  items: [
    { title: 'Official Meta access', check: 'The provider should connect you through Meta’s official WhatsApp Business Platform, not an unofficial workaround that can get your number banned.', ojiva: 'Official Meta Business Service Provider; your number runs on the official WhatsApp Cloud API.' },
    { title: 'Pricing written down in INR', check: 'Ask for Meta’s per-category rates, the platform fee and any markup separately — and whether GST is included.', ojiva: 'Meta’s rates passed through without hidden markup, billed in INR, quoted after a demo.' },
    { title: 'Time to go live', check: 'Meta business verification is the slow part. Ask who does the paperwork and how long it usually takes.', ojiva: 'We guide you through Meta verification; most businesses go live within 48 hours.' },
    { title: 'A chatbot that handles typed questions', check: 'Button-only bots break when customers type. Check that the bot understands free text and hands over to a human.', ojiva: 'AI chatbot plus multi-agent inbox included, with human handover.' },
    { title: 'Integrations', check: 'Your CRM, store or booking system should trigger messages automatically through an API or webhooks.', ojiva: 'REST API and webhooks, with integration guidance for your existing tools.' },
    { title: 'Support you can reach', check: 'Check support hours, language and whether you get a named onboarding contact.', ojiva: 'Bengaluru-based team, Monday to Saturday, with a dedicated onboarding specialist.' },
  ],
};
const WA_GUIDES = [
  { href: '/blogs/whatsapp-business-api-pricing-india/', label: 'WhatsApp API pricing guide' },
  { href: '/blogs/best-whatsapp-business-api-provider-in-india/', label: 'Best WhatsApp API provider in India: full checklist' },
  { href: '/blogs/whatsapp-business-app-vs-api/', label: 'WhatsApp Business App vs API' },
];

export default function WhatsappPageContent({ faqs }) {
  return (
    <>
      <Hero />
      <MessageTypes />
      <PlatformFeatures />
      <HowItWorks />
      <ServiceBuyerGuide id="whatsapp-pricing" pricing={WA_PRICING} choose={WA_CHOOSE} guides={WA_GUIDES} />
      <Industries />
      <ExploreServices />
      {faqs && <FAQ faqs={faqs} subtitle="Everything you need to know about WhatsApp Business API." />}
      <RelatedServices currentPath="/whatsapp" />
      <ServiceLeadForm
        id="get-started"
        source="whatsapp-service"
        eyebrow="WHATSAPP BUSINESS API"
        heading="Start Conversations That Convert"
        headingHighlight="That Convert"
        description="Official Meta BSP. Go live in 48 hours with WhatsApp Business API — AI chatbot, multi-agent inbox, CRM integration, and full India support included."
        perks={[
          'Official Meta Business Service Provider',
          'Green Tick verification support',
          'AI chatbot + multi-agent inbox included',
          'No DLT registration needed',
          'Dedicated onboarding specialist (IST hours)',
        ]}
        stats={[{ val: '98%', lbl: 'Open Rate' }, { val: '500+', lbl: 'Businesses' }, { val: '48hr', lbl: 'Go-Live' }]}
        formTitle="Get WhatsApp API Access"
        formSubtitle="No credit card. No DLT needed. Setup in 48 hours."
        formBadge="Official Meta BSP · No DLT needed · No lock-in"
        submitLabel="Get WhatsApp API →"
      />
    </>
  );
}
