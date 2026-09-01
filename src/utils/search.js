// Plain, predictable keyword search: every word in the query must appear
// somewhere in the article's searchable text. No fuzzy matching, so results
// stay easy to reason about for a legal reference tool.

function searchableText(article) {
  return [article.pasal, article.chapterLabel, article.groupLabel, article.content]
    .filter(Boolean)
    .join(" \u2022 ")
    .toLowerCase();
}

export function searchArticles(articles, query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return articles;

  const pasalOnly = trimmed.match(/^pasal\s+(\d+)$/) || trimmed.match(/^(\d+)$/);
  const words = trimmed.split(/\s+/).filter(Boolean);

  const results = articles.filter((article) => {
    const haystack = searchableText(article);
    return words.every((word) => haystack.includes(word));
  });

  // If the query is literally a pasal number, surface that exact article first.
  if (pasalOnly) {
    const target = parseInt(pasalOnly[1], 10);
    results.sort((a, b) => {
      if (a.pasalNumber === target && b.pasalNumber !== target) return -1;
      if (b.pasalNumber === target && a.pasalNumber !== target) return 1;
      return a.pasalNumber - b.pasalNumber;
    });
  }

  return results;
}

// Splits text into plain/highlighted segments for React rendering, so the
// caller can wrap matches in <mark> without dangerouslySetInnerHTML.
export function highlightSegments(text, query) {
  const words = query.trim().toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [{ text, match: false }];

  const pattern = new RegExp(`(${words.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(pattern);
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, match: words.includes(part.toLowerCase()) }));
}

// The KUHP source marks emphasis with lightweight "**bold**" markdown.
// Split it into plain/bold segments so it renders as real emphasis instead
// of showing literal asterisks.
export function parseRichText(text) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts
    .filter((part) => part.length > 0)
    .map((part, i) => ({ text: part, bold: i % 2 === 1 }));
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
