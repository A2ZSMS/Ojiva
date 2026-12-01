import './HomePremium.css';

// Above-fold — loaded immediately (affect LCP)
import Hero    from './Hero';

// Below-fold — server components (no client JS); only small islands inside
// them (ChannelStory, chat mockup, spotlight, count-up) hydrate
import Services from './sections/Services';
import ChannelStory from './sections/ChannelStory';
import Industries from './sections/Industries';
import SecuritySection from './SecuritySection';
import HowItWorks from './sections/HowItWorks';
import FeatureDeepDive from './FeatureDeepDive';
import PlatformCapabilities from './sections/PlatformCapabilities';
import Testimonials from './sections/Testimonials';
import WhyOjiva from './sections/WhyOjiva';
import BlogPreview from './BlogPreview';
import FaqSchema from './sections/FaqSchema';
import CTA from '@/components/ui/CTA';
import ServiceLeadForm from '@/components/ui/ServiceLeadForm';
import { CHANNEL_SERVICES } from '@/lib/formConfig';

/* ─────────────────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ══ 1. HERO ══════════════════════════════════════════ */}
      <Hero />

      {/* ══ 3. CORE SERVICES ═════════════════════════════════ */}
      <Services />

      {/* ══ 3a. ONE MESSAGE, FOUR CHANNELS (scroll story) ══════ */}
      <ChannelStory />

      {/* ══ 3b. INDUSTRIES ═══════════════════════════════════ */}
      <Industries />

      {/* ══ 4. SECURITY & COMPLIANCE ═════════════════════════ */}
      <SecuritySection />

      {/* ══ 5. HOW IT WORKS ══════════════════════════════════ */}
      <HowItWorks />

      {/* ══ 6. FEATURE DEEP-DIVE ══════════════════════════════ */}
      <FeatureDeepDive />

      {/* ══ 7. PLATFORM CAPABILITIES ══════════════════════════ */}
      <PlatformCapabilities />

      {/* ══ 8. TESTIMONIALS ═══════════════════════════════════ */}
      <Testimonials />

      {/* ══ 9. WHY OJIVA AI ═══════════════════════════════════ */}
      <WhyOjiva />

      {/* ══ 10. BLOG PREVIEW ═════════════════════════════════ */}
      <BlogPreview />

      {/* ══ 10b. LEAD FORM — organic visitors can enquire without leaving ══ */}
      <ServiceLeadForm
        id="get-started"
        source="home"
        eyebrow="TALK TO OUR TEAM"
        heading="Find the right channel for your business"
        headingHighlight="right channel"
        description="Tell us what you want to send — OTPs, order updates, offers or reminders — and our India-based team will suggest the right mix of SMS, WhatsApp, RCS and voice, with DLT registration handled for you."
        perks={[
          'SMS, WhatsApp, RCS, voice and OTP from one dashboard',
          'DLT registration, sender ID and template approvals handled',
          'Smart fallback between channels so messages get through',
          'India-based team, Monday to Saturday',
        ]}
        formTitle="Book a free demo"
        formSubtitle="Takes 30 seconds · Our team will call you back"
        submitLabel="Book My Free Demo →"
        services={CHANNEL_SERVICES}
        urgency={false}
      />

      {/* ══ FAQ Schema (JSON-LD) ══════════════════════════════ */}
      <FaqSchema />

      {/* ══ 11. CTA ═══════════════════════════════════════════ */}
      <CTA
        title="Ready for Better Conversations?"
        subtitle="Talk to our team about the right channels for your business."
        primaryLabel="Book a Demo"
        primaryHref="/book-demo"
        secondaryLabel={null}
        trustItems={[]}
      />
    </>
  );
}
