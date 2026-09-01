import { Search, X } from "react-feather";
import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange, placeholder, resultCount, active }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.field}>
        <Search size={18} className={styles.icon} aria-hidden="true" />
        <input
          type="search"
          inputMode="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Cari pasal berdasarkan kata kunci"
          className={styles.input}
        />
        {value && (
          <button
            type="button"
            className={styles.clear}
            onClick={() => onChange("")}
            aria-label="Hapus pencarian"
          >
            <X size={16} />
          </button>
        )}
      </div>
      {active && (
        <p className={styles.resultCount} role="status">
          {resultCount === 0
            ? "Tidak ada pasal yang cocok"
            : `${resultCount} pasal ditemukan`}
        </p>
      )}
    </div>
  );
}
