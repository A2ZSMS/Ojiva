import { Fragment } from "react";
import { srcSetFor } from "@/lib/imageSrcSet";

const BLOCK_TAG_RE = /<(p|div|ul|ol|li|table|h[1-6]|blockquote|section|figure|pre|hr|dl|form|details|address|fieldset)\b/i;

// Bold lead-in for an icon-list item, with exactly one separator before the
// description. Most post JSON already writes the title with a trailing colon
// ("Official Meta access:"), and the old `{title}:` printed "access::" on
// ~2,000 items across 50 posts. Rules:
//   - trailing colons/spaces in the data are dropped, then one colon is added
//   - titles that already end a sentence (. ? ! , ;) get no colon ("Why?:" → "Why?")
//   - no description → no colon at all
const listLabel = (title, desc) => {
  const text = String(title ?? "").replace(/[\s:]+$/, "");
  if (!text) return "";
  if (!String(desc ?? "").trim() || /[.?!,;]$/.test(text)) return text;
  return `${text}:`;
};

// Renders a single block based on its `type`.
// Each block gets a unique key from the caller.
const renderBlock = (block, blockIdx, sectionId) => {
  if (!block || !block.type) return null;

  switch (block.type) {
    case "p": {
      // A <p> can't contain block elements (<pre>, <ul>, <div>…): the browser
      // splits it, React's tree no longer matches, and the whole post
      // re-renders client-side (hydration error #418). Use a <div> then.
      const html = block.html || "";
      const Tag = BLOCK_TAG_RE.test(html) ? "div" : "p";
      return <Tag key={blockIdx} dangerouslySetInnerHTML={{ __html: html }} />;
    }

    case "h": {
      const level = block.level === 4 ? 4 : 3;
      if (level === 4) {
        return (
          <h4 key={blockIdx} className="fw-bold mt-4">
            {block.text}
          </h4>
        );
      }
      return (
        <h3 key={blockIdx} className="fw-bold mt-4">
          {block.text}
        </h3>
      );
    }

    case "icon-list": {
      const items = Array.isArray(block.items) ? block.items : [];
      return (
        <div key={blockIdx}>
          {items.map((item, i) => (
            <div
              key={i}
              className="d-flex align-items-start mb-3"
            >
              <i
                className={`bi ${item.icon || ""} text-primary me-3 fs-4`}
              ></i>
              <span>
                <strong>{listLabel(item.title, item.desc)}</strong>{" "}
                <span
                  dangerouslySetInnerHTML={{ __html: item.desc || "" }}
                />
              </span>
            </div>
          ))}
        </div>
      );
    }

    // Writer-curated "Related reads" links. This type existed in post JSON
    // since Aug 2026 but had no renderer, so the links never reached the page.
    // The blog validator fails the build if any of these point to a missing post.
    case "related": {
      const items = (Array.isArray(block.items) ? block.items : []).filter(
        (it) => it && it.href && it.title,
      );
      if (!items.length) return null;
      return (
        <ul key={blockIdx} className="list-unstyled mb-0">
          {items.map((item) => (
            <li key={item.href} className="d-flex align-items-start mb-2">
              <i className="bi bi-arrow-right-short text-primary me-1 fs-5 lh-1"></i>
              <a href={item.href} className="fw-semibold">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      );
    }

    case "image":
      return (
        <div key={blockIdx}>
          <img
            loading="lazy"
            decoding="async"
            className="mt-1 mb-3"
            width="100%"
            height="auto"
            src={block.src}
            srcSet={srcSetFor(block.src)}
            sizes="(max-width: 991px) 100vw, 760px"
            alt={block.alt || ""}
          />
          {block.caption ? (
            <figcaption className="text-muted small text-center mb-3">
              {block.caption}
            </figcaption>
          ) : null}
        </div>
      );

    case "accordion": {
      const items = Array.isArray(block.items) ? block.items : [];
      const accId = `${sectionId || "section"}-acc-${blockIdx}`;
      return (
        <div key={blockIdx} className="accordion mt-4" id={accId}>
          {items.map((item, i) => {
            const itemId = `${accId}-item-${i}`;
            return (
              <div className="accordion-item" key={i}>
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${itemId}`}
                  >
                    {item.q}
                  </button>
                </h2>
                <div
                  id={itemId}
                  className="accordion-collapse collapse"
                  data-bs-parent={`#${accId}`}
                >
                  <div
                    className="accordion-body"
                    dangerouslySetInnerHTML={{ __html: item.a || "" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case "table": {
      const headers = Array.isArray(block.headers) ? block.headers : [];
      const rows = Array.isArray(block.rows) ? block.rows : [];
      return (
        <div key={blockIdx} className="table-responsive mb-4">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-light">
              <tr>
                {headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {(Array.isArray(row) ? row : []).map((cell, j) => (
                    <td
                      key={j}
                      dangerouslySetInnerHTML={{ __html: String(cell ?? "") }}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "html":
      return (
        <div
          key={blockIdx}
          dangerouslySetInnerHTML={{ __html: block.content || "" }}
        />
      );

    default:
      return null;
  }
};

// Index of the section after which `midSlot` (the inline lead form) goes:
// halfway through the article body, always before the closing sections.
const CLOSING_SECTION = /^(conclusion|author|faq|related)/i;
const midSlotIndex = (sections) => {
  const end = sections.findIndex((s) => s && CLOSING_SECTION.test(s.id || ""));
  const bodyLen = end > 0 ? end : sections.length;
  if (bodyLen < 3) return -1;
  return Math.floor(bodyLen / 2) - 1;
};

const BlogRenderer = ({ content, midSlot = null }) => {
  if (!content || !Array.isArray(content.sections)) return null;
  const slotAfter = midSlot ? midSlotIndex(content.sections) : -1;

  return (
    <>
      {content.sections.map((section, sIdx) => {
        if (!section) return null;
        const sectionId = section.id || `section-${sIdx}`;
        const blocks = Array.isArray(section.blocks) ? section.blocks : [];

        return (
          <Fragment key={sectionId}>
            <section id={sectionId} className="mb-5 mt-4">
              {section.heading || section.id === "related-blogs" ? (
                <h2 className="fw-bold">{section.heading || "Related reads"}</h2>
              ) : null}
              {blocks.map((block, bIdx) => renderBlock(block, bIdx, sectionId))}
            </section>
            {sIdx === slotAfter ? midSlot : null}
          </Fragment>
        );
      })}
    </>
  );
};

export default BlogRenderer;
