import React, { useMemo } from "react";
import { dataKUHP } from "./Data/dataKUHP.js";
import BabAccordion from "../BabAccordion/BabAccordion.jsx";

const PasalList = ({ searchTerm }) => {
  const filteredData = useMemo(() => {
    if (!searchTerm) {
      return dataKUHP;
    }

    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    return dataKUHP.filter(
      (item) =>
        item.pasal.toLowerCase().includes(lowerCaseSearchTerm) ||
        item.inti.toLowerCase().includes(lowerCaseSearchTerm) ||
        item.bab.toLowerCase().includes(lowerCaseSearchTerm) ||
        item.bagian.toLowerCase().includes(lowerCaseSearchTerm)
    );
  }, [searchTerm]);

  const groupedByBab = useMemo(() => {
    return filteredData.reduce((acc, item) => {
      (acc[item.bab] = acc[item.bab] || []).push(item);
      return acc;
    }, {});
  }, [filteredData]);

  if (searchTerm && filteredData.length === 0) {
    return (
      <p className="pasal-list-empty-message">
        Tidak ada pasal yang cocok dengan kriteria pencarian Anda.
      </p>
    );
  }

  return (
    <div className="pasal-list-container">
      {Object.keys(groupedByBab).map((babTitle) => (
        <BabAccordion
          key={babTitle}
          title={babTitle}
          items={groupedByBab[babTitle]}
          searchTerm={searchTerm}
        />
      ))}
    </div>
  );
};

export default PasalList;
