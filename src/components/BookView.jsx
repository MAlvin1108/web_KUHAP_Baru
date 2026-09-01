import { useMemo, useState } from "react";
import BookHeader from "./BookHeader.jsx";
import SearchBar from "./SearchBar.jsx";
import OutlineGroup from "./OutlineGroup.jsx";
import ArticleCard from "./ArticleCard.jsx";
import { searchArticles } from "../utils/search.js";
import styles from "./BookView.module.css";

export default function BookView({ book, onBack, theme, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());
  const [expandedArticleId, setExpandedArticleId] = useState(null);

  const isSearching = query.trim().length > 0;
  const results = useMemo(() => searchArticles(book.articles, query), [book.articles, query]);

  const toggleGroup = (id) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleArticle = (id) => {
    setExpandedArticleId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.page}>
      <BookHeader book={book} onBack={onBack} theme={theme} onToggleTheme={onToggleTheme} />

      <div className={styles.body}>
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={`Cari kata kunci di ${book.title}\u2026`}
          resultCount={results.length}
          active={isSearching}
        />

        {isSearching ? (
          <div className={styles.results}>
            {results.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                query={query}
                accent={book.accent}
                breadcrumb={[article.groupLabel, article.chapterLabel].filter(Boolean).join(" \u2022 ")}
                expanded={expandedArticleId === article.id}
                onToggle={toggleArticle}
              />
            ))}
          </div>
        ) : (
          <div className={styles.outline}>
            {book.outline.map((entry) =>
              entry.children ? (
                <OutlineGroup
                  key={entry.id}
                  id={entry.id}
                  label={entry.label}
                  count={entry.count}
                  expanded={expandedGroups.has(entry.id)}
                  onToggle={toggleGroup}
                >
                  {entry.children.map((bab) => (
                    <OutlineGroup
                      key={bab.id}
                      id={bab.id}
                      label={bab.label}
                      count={bab.articles.length}
                      level={1}
                      expanded={expandedGroups.has(bab.id)}
                      onToggle={toggleGroup}
                    >
                      {bab.articles.map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          query={query}
                          accent={book.accent}
                          expanded={expandedArticleId === article.id}
                          onToggle={toggleArticle}
                        />
                      ))}
                    </OutlineGroup>
                  ))}
                </OutlineGroup>
              ) : (
                <OutlineGroup
                  key={entry.id}
                  id={entry.id}
                  label={entry.label}
                  count={entry.articles.length}
                  expanded={expandedGroups.has(entry.id)}
                  onToggle={toggleGroup}
                >
                  {entry.articles.map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      query={query}
                      accent={book.accent}
                      expanded={expandedArticleId === article.id}
                      onToggle={toggleArticle}
                    />
                  ))}
                </OutlineGroup>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
