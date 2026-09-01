import { dataKUHP } from "./kuhp.raw.js";
import { ringkasanKUHAP } from "./kuhap.raw.js";

// Strip citation markers like "[cite: 1384, 1385]" left over from the source
// document, normalize stray LaTeX fragments (the source data has "$\frac{1}{3}$"
// or "$\ge$" scattered in a few dozen articles) into plain readable text, then
// tidy up any double spacing left behind.
function cleanLegalText(text) {
  return text
    .replace(/\s*\[cite:[^\]]*\]/g, "")
    .replace(/\$\\{1,2}frac\{(\d+)\}\{(\d+)\}\$/g, "$1/$2")
    .replace(/\$(\d+)\/(\d+)\$/g, "$1/$2")
    .replace(/\$\\{0,2}ge\$/g, "\u2265")
    .replace(/\$\\{0,2}le\$/g, "\u2264")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ +([.,;)])/g, "$1")
    .trim();
}

function pasalNumber(pasal) {
  const match = pasal.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

// Indonesian title-case: capitalize each word, but keep short connector
// words lowercase (unless they open the phrase). Used to turn the KUHAP
// source's ALL-CAPS chapter titles into something legible.
const LOWERCASE_WORDS = new Set([
  "dan", "atau", "di", "ke", "dari", "yang", "untuk", "dengan", "pada", "dalam", "tentang",
]);

function titleCaseID(text) {
  return text
    .toLowerCase()
    .split(" ")
    .map((word, i) => {
      const bare = word.replace(/[.,]/g, "");
      if (i !== 0 && LOWERCASE_WORDS.has(bare)) return word;
      return word
        .split("-")
        .map((seg) => (seg ? seg.charAt(0).toUpperCase() + seg.slice(1) : seg))
        .join("-");
    })
    .join(" ");
}

// Split a "Bab X: Judul Sub-topik" bagian string into its chapter root
// ("Bab X") and the remainder, so KUHP can be browsed two levels deep:
// Buku -> Bab -> Pasal, while still keeping the fuller label for context.
function splitBagian(bagian) {
  const match = bagian.match(/^(Bab [IVXLCDM]+)\s*:?\s*(.*)$/i);
  if (!match) return { root: bagian, rest: "" };
  return { root: match[1], rest: match[2] };
}

// The KUHAP source labels the same chapter number with slightly different
// titles across its entries (e.g. "BAB V PENANGKAPAN, PENAHANAN, ..." and
// "BAB V PENAHANAN, ..." both occur for chapter V). Group by the roman
// numeral alone and keep the first-seen title as the canonical one, so the
// outline doesn't show the same chapter twice under different names.
function splitKuhapBab(bab) {
  const match = bab.match(/^BAB\s+([IVXLCDM]+)\s*(.*)$/i);
  if (!match) return { roman: bab, rest: "" };
  const [, roman, rest] = match;
  return { roman, rest: rest.replace(/\s*\([^)]*\)\s*$/, "").trim() };
}

function buildKUHP() {
  const articles = dataKUHP.map((item, index) => {
    const { root } = splitBagian(item.bagian);
    return {
      id: `kuhp-${index}`,
      book: "kuhp",
      pasal: item.pasal,
      pasalNumber: pasalNumber(item.pasal),
      chapterRoot: root,
      chapterLabel: item.bagian,
      groupLabel: item.bab,
      content: cleanLegalText(item.inti),
    };
  });
  articles.sort((a, b) => a.pasalNumber - b.pasalNumber);

  // Two-level outline: Buku (Kesatu/Kedua) -> Bab -> Pasal
  const bukuOrder = [];
  const bukuMap = new Map();
  for (const article of articles) {
    if (!bukuMap.has(article.groupLabel)) {
      bukuMap.set(article.groupLabel, new Map());
      bukuOrder.push(article.groupLabel);
    }
    const babMap = bukuMap.get(article.groupLabel);
    if (!babMap.has(article.chapterLabel)) {
      babMap.set(article.chapterLabel, []);
    }
    babMap.get(article.chapterLabel).push(article);
  }

  const outline = bukuOrder.map((buku, i) => {
    const babMap = bukuMap.get(buku);
    const children = [...babMap.entries()].map(([label, items], j) => ({
      id: `kuhp-buku${i}-bab${j}`,
      label,
      articles: items,
    }));
    return {
      id: `kuhp-buku${i}`,
      label: buku,
      children,
      count: children.reduce((sum, c) => sum + c.articles.length, 0),
    };
  });

  return { articles, outline };
}

function buildKUHAP() {
  // First pass: work out the canonical (title-cased) label for each
  // chapter root, taking the first variant encountered in pasal order.
  const canonicalByRoot = new Map();
  for (const item of ringkasanKUHAP) {
    const { roman, rest } = splitKuhapBab(item.bab);
    if (!canonicalByRoot.has(roman)) {
      canonicalByRoot.set(roman, `Bab ${roman}: ${titleCaseID(rest)}`);
    }
  }

  const articles = ringkasanKUHAP.map((item, index) => {
    const { roman } = splitKuhapBab(item.bab);
    const chapterLabel = canonicalByRoot.get(roman);
    return {
      id: `kuhap-${index}`,
      book: "kuhap",
      pasal: item.pasal,
      pasalNumber: pasalNumber(item.pasal),
      chapterRoot: `Bab ${roman}`,
      chapterLabel,
      groupLabel: null,
      content: cleanLegalText(item.ringkasan),
    };
  });
  articles.sort((a, b) => a.pasalNumber - b.pasalNumber);

  // Single-level outline: Bab -> Pasal
  const babOrder = [];
  const babMap = new Map();
  for (const article of articles) {
    if (!babMap.has(article.chapterLabel)) {
      babMap.set(article.chapterLabel, []);
      babOrder.push(article.chapterLabel);
    }
    babMap.get(article.chapterLabel).push(article);
  }

  const outline = babOrder.map((label, i) => ({
    id: `kuhap-bab${i}`,
    label,
    articles: babMap.get(label),
  }));

  return { articles, outline };
}

const kuhp = buildKUHP();
const kuhap = buildKUHAP();

export const BOOKS = {
  kuhp: {
    key: "kuhp",
    title: "KUHP",
    fullTitle: "Kitab Undang-Undang Hukum Pidana",
    tagline: "Aturan tentang tindak pidana dan ancaman hukumannya",
    accent: "maroon",
    articles: kuhp.articles,
    outline: kuhp.outline,
    articleCount: kuhp.articles.length,
  },
  kuhap: {
    key: "kuhap",
    title: "KUHAP",
    fullTitle: "Kitab Undang-Undang Hukum Acara Pidana",
    tagline: "Tata cara pemeriksaan perkara pidana, dari penyidikan hingga putusan",
    accent: "emerald",
    articles: kuhap.articles,
    outline: kuhap.outline,
    articleCount: kuhap.articles.length,
  },
};
