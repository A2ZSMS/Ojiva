/**
 * Lead quality checks (Dec 2026).
 *
 * Google Ads counts every thank-you page view as a conversion, and
 * "Maximize conversions" bidding then looks for more people like them. Fake
 * form fills (9999999999, "test", "asdf") teach it to buy junk clicks. These
 * checks stop the obvious fakes BEFORE the thank-you page.
 *
 * Rules are deliberately narrow: every rule shows a visible error, so a real
 * person can always correct and submit (nothing is dropped silently — an
 * earlier hidden spam trap cost real leads). Real numbers and real names,
 * including short ones like "Om" or "Raj", always pass.
 */

import { normalizeIndianMobile } from '@/lib/sms';

const FAKE_MOBILES = new Set([
  '9876543210', '9123456789', '9012345678', '8765432109', '7894561230',
  '9898989898', '9090909090', '8989898989', '7878787878', '6789012345',
]);

/** '' when the mobile looks real, otherwise an error message to show. */
export function mobileProblem(raw) {
  if (!String(raw || '').trim()) return 'Required.';
  const p = normalizeIndianMobile(raw);
  if (!p) return 'Enter a 10-digit mobile number.';
  if (FAKE_MOBILES.has(p)) return 'Please enter your real mobile number.';
  // One digit repeated 7+ times (9999999999, 9000000000, 8888888881).
  const counts = {};
  for (const d of p) counts[d] = (counts[d] || 0) + 1;
  if (Math.max(...Object.values(counts)) >= 7) return 'Please enter your real mobile number.';
  // Only two different digits alternating or blocked (9898989898, 9999900000).
  if (new Set(p).size <= 2) return 'Please enter your real mobile number.';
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
