import { buildMetadata, serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/metadata';
import RcsPageContent from '@/components/services/rcs/RcsPage';
import RelatedGuides from '@/components/ui/RelatedGuides';

export const metadata = buildMetadata({
  title: "RCS Messaging Provider in India — Business Messaging",
  description:
    "RCS messaging provider in India with direct Jio, Airtel and Vi delivery, Google verification in 3–5 days and automatic SMS fallback. See 2026 RCS pricing.",
  path: "/rcs",
  keywords: [
    "RCS Business Messaging India",
    "RCS messaging provider in India",
    "RCS service provider Bangalore",
    "RCS pricing India",
    "RCS messaging platform India",
    "RCS vs SMS India",
    "rich communication services India",
    "Google RCS business",
    "RCS API India",
    "branded messaging India",
    "RCS chatbot India",
    "next-gen SMS India",
    "RCS rich cards",
    "RCS carousel messages",
    "verified business sender India",
  ],
});

const rcsServiceSchema = serviceSchema({ name: 'RCS Business Messaging', description: 'Upgrade from SMS to RCS — rich cards, carousels, suggested replies, branded messages. Google-verified.', url: '/rcs/', keywords: ['RCS Business Messaging India', 'Google RCS', 'RCS API India'] });
const rcsBreadcrumb = breadcrumbSchema([{ name: 'Home', url: 'https://www.ojiva.ai/' }, { name: 'RCS Messaging', url: 'https://www.ojiva.ai/rcs/' }]);

const RCS_FAQS = [
  { q: 'Who is the best RCS messaging provider in India?', a: 'Choose a provider with direct delivery on Jio, Airtel and Vi, Google brand verification handled for you, DLT-compliant SMS fallback for phones without RCS, every rich format, analytics beyond delivery and a written INR rate card. Ojiva AI covers all of these on one platform with SMS, WhatsApp, voice and OTP, and an India-based team.' },
  { q: 'How much does RCS messaging cost in India?', a: 'Indicative 2026 rates are ₹0.35–₹0.80 per delivered message depending on format, or ₹1.50–₹3.00 per 24-hour conversation for chatbot-style sessions, with volume discounts. Phones without RCS receive SMS at standard SMS rates. Ojiva AI gives you an INR rate card for your volume after a free demo.' },
  { q: 'Is there an RCS service provider in Bangalore?', a: 'Yes. Ojiva AI is based in Sahakara Nagar, Bengaluru, and runs RCS campaigns for businesses across India, with Google verification and setup handled by the same team.' },
  { q: 'How long does RCS verification take?', a: 'You need a Google-verified brand sender before sending RCS. Ojiva AI manages the registration end to end, and most registered Indian businesses are verified within three to five business days.' },
  { q: 'What is RCS Business Messaging?', a: 'RCS (Rich Communication Services) is the next generation of SMS — delivering rich cards, carousels, images, videos, suggested replies, and interactive buttons inside the native Android message app. No app download needed by your customers.' },
  { q: 'How is RCS different from SMS?', a: 'SMS is plain text with no branding. RCS delivers a full multimedia experience — verified business name and logo, rich media, interactive buttons, carousels, and real-time read receipts. It\'s like WhatsApp built into the native Android messenger.' },
  { q: 'Which devices and networks support RCS?', a: 'RCS works on Android devices using Google Messages and is supported by 1 billion+ Android users worldwide. Major Indian telecom operators are rapidly expanding RCS coverage across the country.' },
  { q: 'Do I need a new phone number to use RCS?', a: 'No. You use your existing business number. Ojiva AI gets it Google-verified and branded — so customers see your business name and logo instead of an unknown number, building trust immediately.' },
  { q: 'What analytics are available for RCS campaigns?', a: 'Ojiva AI provides delivery reports, read receipts, button click tracking, engagement metrics, and A/B test results — giving you far deeper insights than traditional SMS to optimize every campaign.' },
  { q: 'Is RCS secure and spam-protected?', a: 'Yes. Google verifies every RCS sender before approval. All messages come from a certified business identity, eliminating spoofing and protecting your customers from phishing and fraud.' },
];

export default function RCSPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(rcsServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(rcsBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(RCS_FAQS)) }} />
      <RcsPageContent faqs={RCS_FAQS} />
      <RelatedGuides limit={6} slugs={["what-is-rcs-messaging", "how-to-set-up-rcs-for-business-india", "rcs-vs-sms-key-differences-and-which-is-better-for-business", "grow-business-with-rcs-india", "rcs-marketing-automation-high-converting-campaigns", "best-rcs-message-service-provider-in-india"]} />
    </>
  );
}
