import { notFound } from 'next/navigation';
import blogsData from '../../../../public/data/blog.json';
import meta from '../../../../public/data/metadata.json';
import { BLOG_CATEGORIES as CAT_COLOR, DEFAULT_CATEGORY_COLOR } from '@/lib/blogCategories';
import { faqSchema } from '@/lib/metadata';

// ── JSON-driven blog infrastructure ──────────────────────
import BlogLayout from '@/components/blogs/BlogLayout';
import BlogRenderer from '@/components/blogs/BlogRenderer';
import BlogInlineLead from '@/components/blogs/BlogInlineLead';

// ── JSON Blog Imports (one per slug in blog.json) ──
// Files are organised as public/data/blogs/YYYY/MM/<slug>.json.
// To add a new blog: drop a JSON file into the right YYYY/MM folder,
// then add an import + BlogJson entry here.
import blog_rcs_vs_sms_key_differences_and_which_is_better_for_business from '../../../../public/data/blogs/2026/07/rcs-vs-sms-key-differences-and-which-is-better-for-business.json';
import blog_best_whatsapp_chatbot_service_provider_in_bangalore from '../../../../public/data/blogs/2026/07/best-whatsapp-chatbot-service-provider-in-bangalore.json';
import blog_best_rcs_messaging_service_provider_in_bangalore from '../../../../public/data/blogs/2026/07/best-rcs-messaging-service-provider-in-bangalore.json';
import blog_best_whatsapp_business_api_provider_in_india from '../../../../public/data/blogs/2026/07/best-whatsapp-business-api-provider-in-india.json';
import blog_whatsapp_business_api_for_real_estate from '../../../../public/data/blogs/2026/07/whatsapp-business-api-for-real-estate.json';
import blog_best_whatsapp_chatbot_for_business_in_india from '../../../../public/data/blogs/2026/07/best-whatsapp-chatbot-for-business-in-india.json';
import blog_rcs_marketing_automation_high_converting_campaigns from '../../../../public/data/blogs/2026/07/rcs-marketing-automation-high-converting-campaigns.json';
import blog_best_whatsapp_api_service_provider_in_bangalore from '../../../../public/data/blogs/2026/07/best-whatsapp-api-service-provider-in-bangalore.json';
import blog_best_bulk_sms_service_provider_in_karnataka from '../../../../public/data/blogs/2026/07/best-bulk-sms-service-provider-in-karnataka.json';
import blog_best_rcs_message_service_provider_in_india from '../../../../public/data/blogs/2026/07/best-rcs-message-service-provider-in-india.json';
import blog_grow_business_with_rcs_india from '../../../../public/data/blogs/2026/06/grow-business-with-rcs-india.json';
import blog_whatsapp_api_message_templates_india from '../../../../public/data/blogs/2026/06/whatsapp-api-message-templates-india.json';
import blog_best_whatsapp_bsp_india from '../../../../public/data/blogs/2026/06/best-whatsapp-bsp-india.json';
import blog_dlt_registration_bulk_sms_india from '../../../../public/data/blogs/2026/06/dlt-registration-bulk-sms-india.json';
import blog_whatsapp_business_app_vs_api from '../../../../public/data/blogs/2026/06/whatsapp-business-app-vs-api.json';
import blog_what_is_rcs_messaging from '../../../../public/data/blogs/2026/06/what-is-rcs-messaging.json';
import blog_best_bulk_sms_providers_india from '../../../../public/data/blogs/2026/06/best-bulk-sms-providers-india.json';
import blog_whatsapp_business_api_pricing_india from '../../../../public/data/blogs/2026/06/whatsapp-business-api-pricing-india.json';
import blog_bulk_sms_in_india from '../../../../public/data/blogs/2026/06/bulk-sms-in-india.json';
import blog_rcs_messaging_provider_karnataka_guide from '../../../../public/data/blogs/2026/05/rcs-messaging-provider-karnataka-guide.json';
import blog_why_bulk_sms_most_powerful_marketing_channel_india_2026 from '../../../../public/data/blogs/2026/04/why-bulk-sms-most-powerful-marketing-channel-india-2026.json';
import blog_whatsapp_business_api_vs_regular_whatsapp_indian_businesses from '../../../../public/data/blogs/2026/04/whatsapp-business-api-vs-regular-whatsapp-indian-businesses.json';
import blog_rcs_messaging_future_business_communication_india from '../../../../public/data/blogs/2026/04/rcs-messaging-future-business-communication-india.json';
import blog_bulk_voice_call_ivr_automation_guide_india_2026 from '../../../../public/data/blogs/2026/04/bulk-voice-call-ivr-automation-guide-india-2026.json';
import blog_ai_powered_business_communication_automation_india_2026 from '../../../../public/data/blogs/2026/04/ai-powered-business-communication-automation-india-2026.json';
import blog_Aug05 from "../../../../public/data/blogs/2026/08/Aug05.json";
import blog_whatsapp_business_api_for_travel_agencies from "../../../../public/data/blogs/2026/08/Aug07.json";
import blog_whatsapp_business_api_setup from "../../../../public/data/blogs/2026/08/Aug12.json";
import blog_whatsapp_template_message_types from "../../../../public/data/blogs/2026/08/Aug14.json";
import blog_Aug17 from "../../../../public/data/blogs/2026/08/Aug17.json";
import blog_Aug19 from "../../../../public/data/blogs/2026/08/Aug19.json";
import blog_whatsapp_flows_guide from "../../../../public/data/blogs/2026/08/whatsapp-flows-guide.json";
import blog_whatsapp_templates_for_travel_agencies from "../../../../public/data/blogs/2026/08/Aug24.json";
import blog_best_bulk_sms_service_provider_bangalore from "../../../../public/data/blogs/2026/08/Aug31.json";
import blog_google_rcs_business_messaging from "../../../../public/data/blogs/2026/09/Sep03.json";
import blog_rcs_real_estate_retail_lead_conversion from "../../../../public/data/blogs/2026/09/Sep10.json";
import blog_rcs_business_messaging_travel_tourism from "../../../../public/data/blogs/2026/09/Sep16.json";
import blog_sms_api_in_india from "../../../../public/data/blogs/2026/09/Sep18.json";
import blog_whatsapp_business_api_pricing_update from "../../../../public/data/blogs/2026/09/Sep21.json";
import blog_whatsapp_business_api_provider_in_kerala from "../../../../public/data/blogs/2026/09/Sep23.json";
import blog_rcs_vs_whatsapp_business_api_india from "../../../../public/data/blogs/2026/09/Sep25.json";
import blog_upgrade_bulk_sms_to_rcs_india from "../../../../public/data/blogs/2026/09/Sep30.json";
import blog_how_to_set_up_rcs_for_business_india from "../../../../public/data/blogs/2026/10/Oct07.json";
import blog_types_of_sms_in_india_trai_categories from "../../../../public/data/blogs/2026/10/Oct09.json";
import blog_best_bulk_sms_service_provider_in_hyderabad from "../../../../public/data/blogs/2026/10/Oct12.json";
import blog_whatsapp_otp_vs_sms_otp_india from "../../../../public/data/blogs/2026/10/Oct21.json";
import blog_dlt_registration_charges_india from "../../../../public/data/blogs/2026/10/Oct23.json";
import blog_rcs_messaging_for_ecommerce_d2c_india from "../../../../public/data/blogs/2026/10/Oct26.json";
import blog_whatsapp_cloud_api_india from "../../../../public/data/blogs/2026/10/Oct28.json";
import blog_send_bulk_whatsapp_messages_india from "../../../../public/data/blogs/2026/10/Oct30.json";
import blog_otp_sms_service_india from "../../../../public/data/blogs/2026/11/Nov02.json";
import blog_best_whatsapp_api_service_provider_in_tamil_nadu from "../../../../public/data/blogs/2026/11/Nov04.json";
import blog_abandoned_cart_sms_order_confirmation_sms_india from "../../../../public/data/blogs/2026/11/Nov13.json";
import blog_how_to_run_an_rcs_campaign_india from "../../../../public/data/blogs/2026/11/Nov16.json";
import blog_dlt_approved_sms_template_examples_india from "../../../../public/data/blogs/2026/11/Nov20.json";
import blog_whatsapp_business_api_for_healthcare from "../../../../public/data/blogs/2026/11/Nov23.json";
import blog_bulk_sms_vs_whatsapp_marketing_india from "../../../../public/data/blogs/2026/11/Nov25.json";
import blog_whatsapp_cod_confirmation_india from "../../../../public/data/blogs/2026/11/Nov30.json";
import blog_verified_google_rcs_business_agent_india from "../../../../public/data/blogs/2026/12/Dec02.json";
import blog_rcs_verified_sender_india from "../../../../public/data/blogs/2026/12/Dec04.json";
import blog_whatsapp_green_tick_verification_india from "../../../../public/data/blogs/2026/12/Dec07.json";
import blog_best_whatsapp_api_platform_for_startups_india from "../../../../public/data/blogs/2026/12/Dec09.json";
import blog_bulk_sms_service_for_banks_financial_services_india from "../../../../public/data/blogs/2026/12/Dec11.json";
import blog_whatsapp_chatbot_vs_meta_business_ai_india from "../../../../public/data/blogs/2026/12/Dec14.json";
import blog_otp_sms_message_samples_india from "../../../../public/data/blogs/2026/12/Dec16.json";
import blog_rcs_messaging_for_healthcare_india from "../../../../public/data/blogs/2026/12/Dec18.json";
import blog_rcs_messaging_provider_in_delhi from "../../../../public/data/blogs/2026/12/Dec21.json";


const BlogJson = {
  "rcs-vs-sms-key-differences-and-which-is-better-for-business":
    blog_rcs_vs_sms_key_differences_and_which_is_better_for_business,
  "best-whatsapp-chatbot-service-provider-in-bangalore":
    blog_best_whatsapp_chatbot_service_provider_in_bangalore,
  "best-rcs-messaging-service-provider-in-bangalore":
    blog_best_rcs_messaging_service_provider_in_bangalore,
  "best-whatsapp-business-api-provider-in-india":
    blog_best_whatsapp_business_api_provider_in_india,
  "whatsapp-business-api-for-real-estate":
    blog_whatsapp_business_api_for_real_estate,
  "best-whatsapp-chatbot-for-business-in-india":
    blog_best_whatsapp_chatbot_for_business_in_india,
  "rcs-marketing-automation-high-converting-campaigns":
    blog_rcs_marketing_automation_high_converting_campaigns,
  "best-whatsapp-api-service-provider-in-bangalore":
    blog_best_whatsapp_api_service_provider_in_bangalore,
  "best-bulk-sms-service-provider-in-karnataka":
    blog_best_bulk_sms_service_provider_in_karnataka,
  "best-rcs-message-service-provider-in-india":
    blog_best_rcs_message_service_provider_in_india,
  "grow-business-with-rcs-india": blog_grow_business_with_rcs_india,
  "whatsapp-api-message-templates-india":
    blog_whatsapp_api_message_templates_india,
  "best-whatsapp-bsp-india": blog_best_whatsapp_bsp_india,
  "dlt-registration-bulk-sms-india": blog_dlt_registration_bulk_sms_india,
  "whatsapp-business-app-vs-api": blog_whatsapp_business_app_vs_api,
  "what-is-rcs-messaging": blog_what_is_rcs_messaging,
  "best-bulk-sms-providers-india": blog_best_bulk_sms_providers_india,
  "whatsapp-business-api-pricing-india":
    blog_whatsapp_business_api_pricing_india,
  "bulk-sms-in-india": blog_bulk_sms_in_india,
  "rcs-messaging-provider-karnataka-guide":
    blog_rcs_messaging_provider_karnataka_guide,
  "why-bulk-sms-most-powerful-marketing-channel-india-2026":
    blog_why_bulk_sms_most_powerful_marketing_channel_india_2026,
  "whatsapp-business-api-vs-regular-whatsapp-indian-businesses":
    blog_whatsapp_business_api_vs_regular_whatsapp_indian_businesses,
  "rcs-messaging-future-business-communication-india":
    blog_rcs_messaging_future_business_communication_india,
  "bulk-voice-call-ivr-automation-guide-india-2026":
    blog_bulk_voice_call_ivr_automation_guide_india_2026,
  "ai-powered-business-communication-automation-india-2026":
    blog_ai_powered_business_communication_automation_india_2026,
  "best-whatsapp-business-api-provider-hyderabad": blog_Aug05,
  "whatsapp-business-api-for-travel-agencies":
    blog_whatsapp_business_api_for_travel_agencies,
  "whatsapp-business-api-setup": blog_whatsapp_business_api_setup,
  "whatsapp-template-message-types": blog_whatsapp_template_message_types,
  "rcs-messaging-for-real-estate": blog_Aug17,
  "rcs-messaging-provider-hyderabad": blog_Aug19,
  "whatsapp-flows-guide": blog_whatsapp_flows_guide,
  "whatsapp-templates-for-travel-agencies":
    blog_whatsapp_templates_for_travel_agencies,
  "best-bulk-sms-service-provider-bangalore":
    blog_best_bulk_sms_service_provider_bangalore,
  "google-rcs-business-messaging": blog_google_rcs_business_messaging,
  "rcs-real-estate-retail-lead-conversion":
    blog_rcs_real_estate_retail_lead_conversion,
  "rcs-business-messaging-travel-tourism":
    blog_rcs_business_messaging_travel_tourism,
  "sms-api-in-india": blog_sms_api_in_india,
  "whatsapp-business-api-pricing-update":
    blog_whatsapp_business_api_pricing_update,
  "whatsapp-business-api-provider-in-kerala":
    blog_whatsapp_business_api_provider_in_kerala,
  "rcs-vs-whatsapp-business-api-india": blog_rcs_vs_whatsapp_business_api_india,
  "upgrade-bulk-sms-to-rcs-india": blog_upgrade_bulk_sms_to_rcs_india,
  "how-to-set-up-rcs-for-business-india":
    blog_how_to_set_up_rcs_for_business_india,
  "types-of-sms-in-india-trai-categories":
    blog_types_of_sms_in_india_trai_categories,
  "best-bulk-sms-service-provider-in-hyderabad":
    blog_best_bulk_sms_service_provider_in_hyderabad,
  "whatsapp-otp-vs-sms-otp-india": blog_whatsapp_otp_vs_sms_otp_india,
  "dlt-registration-charges-india": blog_dlt_registration_charges_india,
  "rcs-messaging-for-ecommerce-d2c-india":
    blog_rcs_messaging_for_ecommerce_d2c_india,
  "whatsapp-cloud-api-india": blog_whatsapp_cloud_api_india,
  "send-bulk-whatsapp-messages-india": blog_send_bulk_whatsapp_messages_india,
  "otp-sms-service-india": blog_otp_sms_service_india,
  "best-whatsapp-api-service-provider-in-tamil-nadu":
    blog_best_whatsapp_api_service_provider_in_tamil_nadu,
  "abandoned-cart-sms-order-confirmation-sms-india":
    blog_abandoned_cart_sms_order_confirmation_sms_india,
  "how-to-run-an-rcs-campaign-india": blog_how_to_run_an_rcs_campaign_india,
  "dlt-approved-sms-template-examples-india":
    blog_dlt_approved_sms_template_examples_india,
  "whatsapp-business-api-for-healthcare": blog_whatsapp_business_api_for_healthcare,
  "bulk-sms-vs-whatsapp-marketing-india": blog_bulk_sms_vs_whatsapp_marketing_india,
  "whatsapp-cod-confirmation-india": blog_whatsapp_cod_confirmation_india,
  "verified-google-rcs-business-agent-india": blog_verified_google_rcs_business_agent_india,
  "rcs-verified-sender-india": blog_rcs_verified_sender_india,
  "whatsapp-green-tick-verification-india": blog_whatsapp_green_tick_verification_india,
  "best-whatsapp-api-platform-for-startups-india": blog_best_whatsapp_api_platform_for_startups_india,
  "bulk-sms-service-for-banks-financial-services-india": blog_bulk_sms_service_for_banks_financial_services_india,
  "whatsapp-chatbot-vs-meta-business-ai-india": blog_whatsapp_chatbot_vs_meta_business_ai_india,
  "otp-sms-message-samples-india": blog_otp_sms_message_samples_india,
  "rcs-messaging-for-healthcare-india": blog_rcs_messaging_for_healthcare_india,
  "rcs-messaging-provider-in-delhi": blog_rcs_messaging_provider_in_delhi,
};

// ── Date formatter ───────────────────────────────────────
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC', // YYYY-MM-DD → that exact day, whatever machine builds the site
  });
}

// ── Static Params for SSG ────────────────────────────────
export async function generateStaticParams() {
  return blogsData.map((post) => ({ slug: post.slug }));
}

// ── Per-Post SEO Metadata ────────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = meta.find((post) => post.slug === slug);
  if (!blog) return {};

  return {
    title: blog.title,
    description: blog.description,
    metadataBase: new URL('https://www.ojiva.ai'),
    keywords: blog.keywords,
    authors: [{ name: 'Ojiva AI', url: 'https://www.ojiva.ai/blogs/' }],
    openGraph: {
      title: blog.title,
      description: blog.description,
      url: `https://www.ojiva.ai/blogs/${blog.slug}/`,
      siteName: 'Ojiva AI',
      type: 'article',
      publishedTime: blog.date,
      modifiedTime: blog.updated || blog.date,
      authors: ['https://www.ojiva.ai'],
      section: blog.category || 'Business Communication',
      tags: blog.keywords ? blog.keywords.split(',').map(k => k.trim()) : [],
      locale: 'en_IN',
      images: [{
        url: blog.image
          ? (blog.image.startsWith('http') ? blog.image : `https://www.ojiva.ai${blog.image}`)
          : 'https://www.ojiva.ai/og-image.jpg',
        width: 1200,
        height: 1200,
        alt: blog.title,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.description,
      images: [blog.image
        ? (blog.image.startsWith('http') ? blog.image : `https://www.ojiva.ai${blog.image}`)
        : 'https://www.ojiva.ai/og-image.jpg'],
      creator: '@OjivaAi',
      site: '@OjivaAi',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    alternates: { canonical: `https://www.ojiva.ai/blogs/${blog.slug}/` },
  };
}

// ── BlogPosting JSON-LD builder ──────────────────────────
function blogPostingSchema(blog) {
  const absImage = blog.image
    ? (blog.image.startsWith('http') ? blog.image : `https://www.ojiva.ai${blog.image}`)
    : 'https://www.ojiva.ai/og-image.jpg';
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.description,
    image: absImage,
    url: `https://www.ojiva.ai/blogs/${blog.slug}/`,
    datePublished: blog.date,
    dateModified: blog.updated || blog.date,   // set "updated" in blog.json when a post is meaningfully revised
    author: {
      '@type': 'Organization',
      name: 'Ojiva AI',
      url: 'https://www.ojiva.ai/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ojiva AI',
      url: 'https://www.ojiva.ai/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.ojiva.ai/ojiva-logo-optimized.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.ojiva.ai/blogs/${blog.slug}/`,
    },
    keywords: blog.keywords || '',
    articleSection: blog.category || 'Business Communication',
    inLanguage: 'en-IN',
  };
}

// ── FAQPage JSON-LD builder ──────────────────────────────
// Built from the post's own accordion blocks, so the markup always matches
// the questions and answers a reader sees on the page.
function blogFaqSchema(content) {
  const text = (html) => String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  const faqs = (content?.sections || [])
    .flatMap((section) => section.blocks || [])
    .filter((block) => block.type === 'accordion')
    .flatMap((block) => block.items || [])
    .map(({ q, a }) => ({ q: text(q), a: text(a) }))
    .filter(({ q, a }) => q && a);
  return faqs.length ? faqSchema(faqs) : null;
}

// ── BreadcrumbList JSON-LD builder ───────────────────────
function blogBreadcrumbSchema(blog) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ojiva.ai/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ojiva.ai/blogs/' },
      { '@type': 'ListItem', position: 3, name: blog.title, item: `https://www.ojiva.ai/blogs/${blog.slug}/` },
    ],
  };
}

// ── Page Component ───────────────────────────────────────
export default async function BlogPost({ params }) {
  const { slug } = await params;
  const blog = blogsData.find((post) => post.slug === slug);

  if (!blog) return notFound();

  const jsonContent = BlogJson[blog.slug];

  if (!jsonContent) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold">Blog content coming soon</h2>
        <p className="text-muted">We couldn&apos;t find the requested blog content. Please check back later.</p>
      </div>
    );
  }

  const catColor = CAT_COLOR[blog.category] || DEFAULT_CATEGORY_COLOR;
  const faqLd = blogFaqSchema(jsonContent);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema(blog)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogBreadcrumbSchema(blog)) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      {/* ── Dark Hero ─────────────────────────────────── */}
      <section className="blog-post-hero" aria-label="Blog post header">
        {/* Dot grid */}
        <div className="blog-post-hero-grid" aria-hidden="true" />
        {/* Radial glow — category colour */}
        <div
          className="blog-post-hero-glow"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${catColor}30 0%, transparent 65%)`,
          }}
        />

        <div className="container blog-post-hero-inner">
          {/* Category badge */}
          <div
            className="blog-post-cat-badge"
            style={{ color: catColor, borderColor: `${catColor}55` }}
          >
            <span className="blog-post-cat-dot" style={{ background: catColor }} />
            {blog.category}
          </div>

          {/* Title */}
          <h1 className="blog-post-hero-title">{blog.title}</h1>

          {/* Description */}
          <p className="blog-post-hero-desc">{blog.description}</p>

          {/* Meta */}
          <div className="blog-post-hero-meta">
            <span>{formatDate(blog.date)}</span>
            <span className="blog-post-meta-sep">·</span>
            <span>5 min read</span>
            <span className="blog-post-meta-sep">·</span>
            <span>Ojiva AI</span>
          </div>
        </div>
      </section>

      {/* ── Blog Content ──────────────────────────────── */}
      <BlogLayout
        slug={blog.slug}
        title={blog.title}
        category={blog.category}
        toc={jsonContent.toc}
      >
        <BlogRenderer
          content={jsonContent}
          midSlot={<BlogInlineLead slug={blog.slug} category={blog.category} />}
        />
      </BlogLayout>
    </>
  );
}
