import React, { useState } from "react";
// Tidak perlu import styles.css di sini karena sudah diimpor di App.jsx

// Fungsi utilitas untuk memberikan highlight pada teks yang cocok dengan pencarian
const highlightText = (text, highlight) => {
  if (!highlight.trim()) return text;

  // Menggunakan RegEx untuk membagi teks berdasarkan highlight (case-insensitive)
  const regex = new RegExp(`(${highlight})`, "gi");

  return text.split(regex).map((part, index) =>
    regex.test(part) ? (
      <span key={index} className="highlight">
        {part}
      </span>
    ) : (
      part
    )
  );
};

const BabAccordion = ({ title, items, searchTerm }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Menghitung jumlah pasal yang cocok dalam Bab ini
  const totalPasal = items.length;

  // Hapus definisi warna yang tidak diperlukan

  return (
    <div className="bab-accordion">
      {/* Tombol Accordion dengan conditional class */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`bab-accordion-button ${isOpen ? "open" : ""}`}
      >
        {isOpen ? "▼" : "▶"} {title} ({totalPasal} Pasal)
      </button>

      {/* Konten Pasal */}
      {isOpen && (
        <div className="bab-accordion-content">
          {items.map((item, index) => (
            <div
              key={index}
              className={`pasal-item ${
                index < items.length - 1 ? "pasal-item-border" : ""
              }`}
            >
              {/* Tampilan Pasal */}
              <p className="pasal-title">
                {highlightText(item.pasal, searchTerm)}
              </p>

              {/* Tampilan Intisari */}
              <p className="pasal-inti">
                <span className="pasal-inti-label">Intisari:</span>{" "}
                {highlightText(item.inti, searchTerm)}
              </p>

              {/* Tampilan Bagian (Informasi Tambahan) */}
              <p className="pasal-bagian">
                Bagian: {highlightText(item.bagian, searchTerm)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BabAccordion;
