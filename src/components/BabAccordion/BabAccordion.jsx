import React, { useState } from "react";

const highlightText = (text, highlight) => {
  if (!highlight.trim()) return text;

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

  const totalPasal = items.length;

  return (
    <div className="bab-accordion">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`bab-accordion-button ${isOpen ? "open" : ""}`}
      >
        {isOpen ? "▼" : "▶"} {title} ({totalPasal} Pasal)
      </button>

      {isOpen && (
        <div className="bab-accordion-content">
          {items.map((item, index) => (
            <div
              key={index}
              className={`pasal-item ${
                index < items.length - 1 ? "pasal-item-border" : ""
              }`}
            >
              <p className="pasal-title">
                {highlightText(item.pasal, searchTerm)}
              </p>

              <p className="pasal-inti">
                <span className="pasal-inti-label">Intisari:</span>{" "}
                {highlightText(item.inti, searchTerm)}
              </p>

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
