import { buildMetadata, serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/metadata';
import WhatsappPageContent from '@/components/services/whatsapp/WhatsappPage';
import RelatedGuides from '@/components/ui/RelatedGuides';

export const metadata = buildMetadata({
  title: "WhatsApp Business API Provider in India — Official Meta BSP",
  description:
    "WhatsApp Business API provider in India: official Meta BSP, Meta's rates passed through in INR, AI chatbot and team inbox, live in 48 hours. See 2026 pricing.",
  path: "/whatsapp",
  keywords: [
    "WhatsApp Business API India",
    "WhatsApp Business API provider in India",
    "WhatsApp API provider Bangalore",
    "WhatsApp Business API pricing India",
    "WhatsApp Business solution provider India",
    "WhatsApp chatbot India",
    "WhatsApp marketing India",
    "Meta BSP India",
    "WhatsApp bulk messaging",
  ],
});

const waServiceSchema = serviceSchema({ name: 'WhatsApp Business API', description: "India's trusted WhatsApp Business API provider — template messages, interactive buttons, catalogs, chatbots. Meta-approved BSP.", url: '/whatsapp/', keywords: ['WhatsApp Business API India', 'WhatsApp chatbot', 'Meta BSP India'] });
const waBreadcrumb = breadcrumbSchema([{ name: 'Home', url: 'https://www.ojiva.ai/' }, { name: 'WhatsApp Business', url: 'https://www.ojiva.ai/whatsapp/' }]);

const WHATSAPP_FAQS = [
  { q: 'Who is the best WhatsApp Business API provider in India?', a: 'The best provider for you connects through Meta\'s official WhatsApp Business Platform, shows Meta\'s per-category rates and its own fees separately in INR, gets you live quickly and gives you a chatbot plus team inbox with local support. Ojiva AI is an official Meta Business Service Provider: Meta\'s rates are passed through without hidden markup, most businesses go live within 48 hours, and our team is based in Bengaluru.' },
  { q: 'How much does WhatsApp Business API cost in India?', a: 'Meta charges per delivered template message: about ₹0.8631 for marketing and about ₹0.115 for utility and authentication messages in 2026, while replies inside the 24-hour service window are free. On top of that you pay your provider\'s platform fee and 18% GST. Ojiva AI passes Meta\'s rates through without hidden markup and quotes your exact volume after a free demo.' },
  { q: 'Is there a WhatsApp Business API provider in Bangalore?', a: 'Yes. Ojiva AI is based in Sahakara Nagar, Bengaluru, and sets up the WhatsApp Business API for businesses across India, with onboarding and support from the same team.' },
  { q: 'What is a WhatsApp BSP?', a: 'A Business Solution Provider (BSP) is a Meta-approved partner that connects businesses to the WhatsApp Business Platform and provides the dashboard, templates, chatbot and support around it. Ojiva AI is an official Meta Business Service Provider.' },
  { q: 'What is WhatsApp Business API?', a: 'WhatsApp Business API is a cloud-hosted solution that enables businesses to manage WhatsApp messaging at scale. Ojiva AI, an official Meta BSP, provides seamless integration — no server maintenance required.' },
  { q: 'How do I get started with Ojiva WhatsApp API?', a: 'Sign up on Ojiva AI, connect your WhatsApp Business number via Facebook Business Manager, and start sending messages. The entire onboarding takes under 48 hours with dedicated support.' },
  { q: 'What are the key benefits of WhatsApp Business API?', a: 'High scalability for large message volumes, real-time analytics, CRM and ERP integration, 98% open rates, interactive buttons, product catalogs, and reliable cloud infrastructure without ongoing maintenance.' },
  { q: 'Is WhatsApp messaging secure?', a: 'Yes. WhatsApp uses end-to-end encryption for all messages. Ojiva AI\'s platform is hosted on secure, compliant infrastructure aligned with global privacy standards including GDPR.' },
  { q: 'Can I use WhatsApp API for customer support?', a: 'Absolutely. Automate responses to common queries, route conversations to the right agents, and provide personalized support — all from a single dashboard with full conversation history and context.' },
  { q: 'What kind of businesses benefit from WhatsApp API?', a: 'E-commerce, healthcare, education, banking, travel, and real estate businesses benefit greatly — any business that needs fast, reliable, and personal customer communication at scale.' },
  { q: 'Can I integrate WhatsApp API with my existing CRM or ERP?', a: 'Yes, Ojiva AI integrates with popular CRMs, ERPs, payment gateways, and marketing automation tools. Pre-built integrations and REST APIs make setup straightforward for your tech team.' },
  { q: 'What analytics does the WhatsApp API provide?', a: 'Delivery rates, read receipts, click-through rates, engagement metrics, and campaign performance insights — all available in Ojiva AI\'s real-time analytics dashboard for data-driven decisions.' },
];

export default function WhatsAppPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(waServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(waBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(WHATSAPP_FAQS)) }} />
      <WhatsappPageContent faqs={WHATSAPP_FAQS} />
      <RelatedGuides limit={6} slugs={["best-whatsapp-business-api-provider-in-india", "whatsapp-business-api-pricing-india", "whatsapp-business-api-setup", "whatsapp-template-message-types", "whatsapp-business-app-vs-api", "best-whatsapp-bsp-india"]} />
    </>
  );
}
