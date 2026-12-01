/**
 * Central config for all lead/contact forms across Ojiva AI.
 * Update here — changes apply everywhere automatically.
 */

/* ── Web3Forms ──────────────────────────────────────────────── */
export const WEB3_ACCESS_KEY = 'b5a4d0e7-4c4c-4ff4-b11b-8026740ac809';

/* ── Service options for multi-channel lead forms ──────────────
   (homepage, industry pages, blog posts). Values are the labels the
   sales team already sees in TeleCRM from the lead popup. */
export const CHANNEL_SERVICES = [
  { value: '',                      label: 'Select a service' },
  { value: 'WhatsApp Business API', label: 'WhatsApp Business API' },
  { value: 'Bulk SMS',              label: 'Bulk SMS' },
  { value: 'RCS Messaging',         label: 'RCS Messaging' },
  { value: 'OTP SMS',               label: 'OTP (SMS / WhatsApp)' },
  { value: 'Voice / IVR',           label: 'Voice / IVR' },
  { value: 'WhatsApp Chatbot',      label: 'WhatsApp Chatbot' },
  { value: 'Not sure yet',          label: 'Not sure yet — advise me' },
];

/* ── Thank-you URLs ─────────────────────────────────────────── */
export const THANK_YOU_LANDING = '/whatsapp-api-service/thank-you';
export const THANK_YOU_SERVICE = '/thank-you';

/* ── Lead welcome SMS ───────────────────────────────────────── */

/**
 * Same-origin PHP proxy at public/api/send-sms.php.
 *
 * It is NOT a direct call to nexus.ojiva.ai on purpose: that host sends no
 * CORS headers (a browser fetch to it fails before leaving the page), and its
 * API key must never ship inside the JS bundle. The proxy holds the key.
 *
 * PHP does not run under `next dev`. To test locally:
 *     npm run build && php -S 127.0.0.1:8080 -t out
 */
export const SMS_ENDPOINT = '/api/send-sms.php';

/**
 * ⚠️ TESTING SWITCH — set back to `false` to restore the full lead pipeline.
 *
 * While true, every form fires ONLY the welcome SMS. TeleCRM, the OpenAI Ads
 * pixel and Web3Forms are all skipped, so test submissions create no
 * CRM leads, no emails and no ad conversions.
 *
 * Enabled 2026-09-10 for SMS testing.
 */
export const TEST_MODE_SMS_ONLY = false;
