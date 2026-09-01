import { ChevronRight } from "react-feather";
import styles from "./OutlineGroup.module.css";

export default function OutlineGroup({ id, label, count, level = 0, expanded, onToggle, children }) {
  const contentId = `${id}-group-content`;

  return (
    <div className={`${styles.group} ${level > 0 ? styles.nested : ""}`}>
      <button
        type="button"
        className={styles.header}
        onClick={() => onToggle(id)}
        aria-expanded={expanded}
        aria-controls={contentId}
      >
        <ChevronRight
          size={16}
          className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
        <span className={styles.label}>{label}</span>
        <span className={styles.count}>{count}</span>
      </button>
      {expanded && (
        <div id={contentId} className={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
}
