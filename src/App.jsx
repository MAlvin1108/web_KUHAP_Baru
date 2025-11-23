import React, { useState } from "react";
import PasalList from "./components/pasallist/pasallist.jsx";
import "./components/styles.css";

const Header = ({ searchTerm, onSearchChange }) => (
  <header className="header">
    <h1>📘 KUHP Baru (UU No. 1 Tahun 2023)</h1>
    <input
      type="text"
      placeholder="Cari Pasal, Bab, atau Intisari..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      className="search-input"
    />
  </header>
);

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="app-container">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />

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
