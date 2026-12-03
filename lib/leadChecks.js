/**
 * Lead quality checks (Dec 2026).
 *
 * Google Ads counts every thank-you page view as a conversion, and
 * "Maximize conversions" bidding then looks for more people like them. Fake
 * form fills ("test", "asdf") teach it to buy junk clicks. The name check
 * stops obvious fakes BEFORE the thank-you page; mobiles get a format check only.
 *
 * Rules are deliberately narrow: every rule shows a visible error, so a real
 * person can always correct and submit (nothing is dropped silently — an
 * earlier hidden spam trap cost real leads). Real numbers and real names,
 * including short ones like "Om" or "Raj", always pass.
 */

import { normalizeIndianMobile } from '@/lib/sms';

/**
 * '' when the mobile is a valid Indian number, otherwise an error message.
 * Format check only: any valid 10-digit mobile is accepted (owner's decision,
 * Dec 3 2026 — blocking "fake-looking" numbers risked losing real leads).
 */
export function mobileProblem(raw) {
  if (!String(raw || '').trim()) return 'Required.';
  if (!normalizeIndianMobile(raw)) return 'Enter a 10-digit mobile number.';
  return '';
}

const JUNK_NAMES = new Set([
  'test', 'testing', 'tester', 'asdf', 'asd', 'qwerty', 'abc', 'abcd', 'xyz',
  'aaa', 'na', 'n/a', 'none', 'null', 'nil', 'no', 'name', 'my name', 'fake',
  'demo', 'sample', 'user', 'admin', 'hello', 'hi', 'ok', 'xxx', 'zzz',
]);

/** '' when the name looks real, otherwise an error message to show. */
export function nameProblem(raw) {
  const t = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!t) return 'Required.';
  if (t.length < 2) return 'Enter your name.';
  if (!/\p{L}/u.test(t)) return 'Enter your name.';                       // digits or symbols only
  if (/\d{4,}/.test(t)) return 'Enter your name (no phone numbers).';      // a number typed into the name box
  if (/^(.)\1+$/iu.test(t.replace(/\s/g, ''))) return 'Enter your name.'; // "aaaa", "kkk"
  if (JUNK_NAMES.has(t.toLowerCase())) return 'Please enter your real name.';
  return '';
}
