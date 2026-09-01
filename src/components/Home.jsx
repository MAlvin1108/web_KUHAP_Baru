import { ArrowRight, Moon, Sun } from "react-feather";
import { BOOKS } from "../data/normalize.js";
import styles from "./Home.module.css";

export default function Home({ onOpenBook, theme, onToggleTheme }) {
  return (
    <div className={styles.page}>
      <button
        type="button"
        className={styles.themeToggle}
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Ganti ke tampilan terang" : "Ganti ke tampilan gelap"}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className={styles.hero}>
        <div className={styles.mark} aria-hidden="true">
          §
        </div>
        <h1 className={styles.title}>Buku Saku Hukum</h1>
        <p className={styles.subtitle}>
          Rujukan cepat KUHP dan KUHAP terbaru. Cari pasal dengan kata kunci, atau telusuri
          langsung per bab.
        </p>
      </div>

      <div className={styles.shelf}>
        {Object.values(BOOKS).map((book) => (
          <button
            key={book.key}
            type="button"
            className={`${styles.spine} ${styles[book.accent]}`}
            onClick={() => onOpenBook(book.key)}
          >
            <span className={styles.spineEdge} aria-hidden="true" />
            <div className={styles.spineBody}>
              <span className={styles.spineTitle}>{book.title}</span>
              <span className={styles.spineFullTitle}>{book.fullTitle}</span>
              <span className={styles.spineCount}>{book.articleCount} pasal</span>
              <p className={styles.spineTagline}>{book.tagline}</p>
              <span className={styles.spineFooter}>
                Buka buku
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <p className={styles.footnote}>
        KUHP baru diundangkan 2 Januari 2026 dan mulai berlaku efektif 2 Januari 2029 (Pasal 624).
      </p>
    </div>
  );
}
