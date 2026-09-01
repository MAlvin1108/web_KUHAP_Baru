import { ChevronDown } from "react-feather";
import { highlightSegments, parseRichText } from "../utils/search.js";
import styles from "./ArticleCard.module.css";

function Highlighted({ text, query }) {
  const richSegments = parseRichText(text);
  return richSegments.map((seg, i) => {
    const inner = query ? (
      highlightSegments(seg.text, query).map((sub, j) =>
        sub.match ? <mark key={j}>{sub.text}</mark> : sub.text
      )
    ) : (
      seg.text
    );
    return seg.bold ? <strong key={i}>{inner}</strong> : <span key={i}>{inner}</span>;
  });
}

export default function ArticleCard({ article, expanded, onToggle, query, breadcrumb, accent }) {
  const contentId = `${article.id}-content`;

  return (
    <article className={`${styles.card} ${styles[accent]} ${expanded ? styles.expanded : ""}`}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => onToggle(article.id)}
        aria-expanded={expanded}
        aria-controls={contentId}
      >
        <div className={styles.heading}>
          <span className={styles.pasal}>{article.pasal}</span>
          {breadcrumb && <span className={styles.breadcrumb}>{breadcrumb}</span>}
        </div>
        <p className={`${styles.preview} ${expanded ? styles.previewHidden : ""}`}>
          <Highlighted text={article.content} query={query} />
        </p>
        <ChevronDown size={18} className={styles.chevron} aria-hidden="true" />
      </button>
      <div
        id={contentId}
        className={styles.contentWrap}
        style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
      >
        <div className={styles.contentInner}>
          <p className={styles.content}>
            <Highlighted text={article.content} query={query} />
          </p>
        </div>
      </div>
    </article>
  );
}
