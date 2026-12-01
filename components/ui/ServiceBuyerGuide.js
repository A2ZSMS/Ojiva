import Link from 'next/link';
import styles from './ServiceBuyerGuide.module.css';

/**
 * ServiceBuyerGuide — the "pricing + how to choose a provider" block on
 * service pages (Dec 2026). Search Console showed /whatsapp/ and /rcs/ at
 * positions 35–80 for "… provider in India", "… pricing", "best … provider":
 * the pages described features but never answered those questions, while
 * blog posts did. This block answers them on the service page itself.
 *
 * Server component (no client JS). Figures come from Ojiva's own published
 * pricing guides; pages pass them in as data.
 */
export default function ServiceBuyerGuide({ id, pricing, choose, guides = [] }) {
  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-pricing`}>
      <div className="container">
        {/* ── Pricing ── */}
        <div className={styles.head}>
          <p className={styles.eyebrow}>{pricing.eyebrow}</p>
          <h2 id={`${id}-pricing`} className={styles.h2}>{pricing.title}</h2>
          <p className={styles.lead}>{pricing.intro}</p>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr>{pricing.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {pricing.rows.map((r) => (
                <tr key={r[0]}>{r.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
        {pricing.note && <p className={styles.note}>{pricing.note}</p>}
        {pricing.extras && (
          <div className={styles.extras}>
            {pricing.extras.map(({ title, text }) => (
              <div key={title} className={styles.extra}><strong>{title}</strong><span>{text}</span></div>
            ))}
          </div>
        )}
        {pricing.ojiva && (
          <div className={styles.ojiva}>
            <p><strong>How Ojiva AI prices it:</strong> {pricing.ojiva}</p>
            <a href="#get-started" className={styles.cta}>Get a quote for your volume →</a>
          </div>
        )}

        {/* ── How to choose ── */}
        <div className={`${styles.head} ${styles.second}`}>
          <p className={styles.eyebrow}>{choose.eyebrow}</p>
          <h2 className={styles.h2}>{choose.title}</h2>
          <p className={styles.lead}>{choose.intro}</p>
        </div>
        <ol className={styles.grid}>
          {choose.items.map(({ title, check, ojiva }, i) => (
            <li key={title} className={styles.card}>
              <span className={styles.num} aria-hidden="true">{i + 1}</span>
              <h3 className={styles.h3}>{title}</h3>
              <p className={styles.check}>{check}</p>
              <p className={styles.ours}><span>Ojiva AI:</span> {ojiva}</p>
            </li>
          ))}
        </ol>

        {guides.length > 0 && (
          <p className={styles.guides}>
            Go deeper:{' '}
            {guides.map(({ href, label }, i) => (
              <span key={href}>{i > 0 && ' · '}<Link href={href}>{label}</Link></span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
