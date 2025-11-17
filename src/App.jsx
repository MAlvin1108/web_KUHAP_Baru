import React, { useState } from "react";
import PasalList from "./components/pasallist/pasallist.jsx";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Warna Skema
  const colorPrimary = "#FFFFFF";
  const colorSecondary = "#007BFF";

  // Komponen Header dan Search Bar
  const Header = () => (
    <header
      style={{
        backgroundColor: colorPrimary,
        padding: "25px 30px",
        borderBottom: `8px solid ${colorSecondary}`, // Secondary Color: Biru
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h1
        style={{
          color: colorSecondary,
          fontSize: "32px",
          margin: "0 0 15px 0",
          fontWeight: "800",
        }}
      >
        📘 KUHP Baru (UU No. 1 Tahun 2023)
      </h1>
      <input
        type="text"
        placeholder="Cari Pasal, Bab, atau Intisari (Contoh: Pasal 411, Asas Legalitas)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          fontSize: "18px",
          padding: "12px 15px",
          width: "calc(100% - 30px)",
          border: `2px solid ${colorSecondary}`,
          borderRadius: "8px",
          boxShadow: "0 1px 5px rgba(0, 0, 0, 0.05)",
        }}
      />
    </header>
  );

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <Header />
      <main>
        <PasalList searchTerm={searchTerm} />
      </main>
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          fontSize: "14px",
          color: "#888",
        }}
      >
        Data ringkasan dari Buku Kesatu dan Kedua KUHP Baru.
      </footer>
    </div>
  );
};

export default App;
