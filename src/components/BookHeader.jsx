import { ArrowLeft, Moon, Sun } from "react-feather";
import styles from "./BookHeader.module.css";

export default function BookHeader({ book, onBack, theme, onToggleTheme }) {
  return (
    <header className={`${styles.bar} ${styles[book.accent]}`}>
      <button type="button" className={styles.back} onClick={onBack} aria-label="Kembali ke beranda">
        <ArrowLeft size={20} />
      </button>
      <div className={styles.titleBlock}>
        <span className={styles.title}>{book.title}</span>
        <span className={styles.count}>{book.articleCount} pasal</span>
      </div>
      <button
        type="button"
        className={styles.themeToggle}
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Ganti ke tampilan terang" : "Ganti ke tampilan gelap"}
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </header>
  );
}
