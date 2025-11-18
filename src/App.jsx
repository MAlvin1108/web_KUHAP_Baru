import React, { useState } from "react";
import PasalList from "./components/pasallist/pasallist.jsx";
import "./components/styles.css"; // Import CSS baru

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Komponen Header dan Search Bar
  const Header = () => (
    <header className="header">
      <h1>📘 KUHP Baru (UU No. 1 Tahun 2023)</h1>
      <input
        type="text"
        placeholder="Cari Pasal, Bab, atau Intisari (Contoh: Pasal 411, Asas Legalitas)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
    </header>
  );

  return (
    <div className="app-container">
      <Header />
      <main>
        <PasalList searchTerm={searchTerm} />
      </main>
      <footer className="app-footer">
        Data ringkasan dari Buku Kesatu dan Kedua KUHP Baru.
      </footer>
    </div>
  );
};

export default App;
