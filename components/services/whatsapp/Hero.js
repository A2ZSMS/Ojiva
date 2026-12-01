import Ico from '@/components/ui/Ico';
import ServiceHero from '@/components/services/shared/ServiceHero';
import { METRICS } from './data';

export default function Hero() {
  return (
    <ServiceHero
      variant="whatsapp"
      badge={<><Ico e="💬" /> WhatsApp Business API</>}
      title={<><span className="sh-accent sh-accent-wa">WhatsApp Business API</span><br />Provider in India, Built to Scale</>}
      description="Send interactive notifications, run AI chatbots, showcase product catalogues, and close more sales — all inside WhatsApp. Official Meta BSP with 98% open rates."
      ctaPrimary={{   href: '/contact',   label: 'Get WhatsApp API →' }}
      ctaSecondary={{ href: '/book-demo', label: 'Book a Demo' }}
      metrics={METRICS}
    />
  );
}
