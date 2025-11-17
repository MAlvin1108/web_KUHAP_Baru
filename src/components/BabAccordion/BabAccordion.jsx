import React, { useState } from "react";

// Fungsi utilitas untuk memberikan highlight pada teks yang cocok dengan pencarian
const highlightText = (text, highlight) => {
  if (!highlight.trim()) return text;

  // Menggunakan RegEx untuk membagi teks berdasarkan highlight (case-insensitive)
  const regex = new RegExp(`(${highlight})`, "gi");

  return text.split(regex).map((part, index) =>
    regex.test(part) ? (
      // Secondary Color: Biru
      <span
        key={index}
        style={{
          backgroundColor: "#007BFF",
          color: "#FFFFFF",
          fontWeight: "bold",
          padding: "1px 3px",
          borderRadius: "3px",
        }}
      >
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

  // Warna yang digunakan
  const colorSecondary = "#007BFF"; // Biru
  const colorThird = "#FFA500"; // Oranye

  return (
    <div
      style={{
        marginBottom: "15px",
        border: `2px solid ${colorThird}`, // Border Oranye
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        backgroundColor: "#FFFFFF",
      }}
    >
      {/* Tombol Accordion */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "20px",
          textAlign: "left",
          fontSize: "22px", // Font besar
          fontWeight: "bold",
          backgroundColor: isOpen ? colorThird : "#FFFFFF",
          color: isOpen ? "#FFFFFF" : "#333333",
          border: "none",
          cursor: "pointer",
          borderRadius: "8px 8px 0 0",
          transition: "background-color 0.3s",
        }}
      >
        {isOpen ? "▼" : "▶"} {title} ({totalPasal} Pasal)
      </button>

      {/* Konten Pasal */}
      {isOpen && (
        <div
          style={{
            padding: "15px",
            backgroundColor: "#F9F9F9",
            borderTop: isOpen ? "1px solid #E0E0E0" : "none",
          }}
        >
          {items.map((item, index) => (
            <div
              key={index}
              style={{
                borderBottom:
                  index < items.length - 1 ? "1px solid #EEEEEE" : "none",
                padding: "15px 0",
              }}
            >
              {/* Tampilan Pasal (Secondary Color: Biru) */}
              <p
                style={{
                  fontWeight: "700",
                  color: colorSecondary,
                  fontSize: "18px",
                  margin: "0 0 5px 0",
                }}
              >
                {highlightText(item.pasal, searchTerm)}
              </p>

              {/* Tampilan Intisari */}
              <p style={{ fontSize: "16px", margin: "0" }}>
                <span style={{ fontWeight: "600", color: "#555" }}>
                  Intisari:
                </span>{" "}
                {highlightText(item.inti, searchTerm)}
              </p>

              {/* Tampilan Bagian (Informasi Tambahan) */}
              <p
                style={{ fontSize: "14px", color: "#888", margin: "5px 0 0 0" }}
              >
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
