import Home from "./components/Home.jsx";
import BookView from "./components/BookView.jsx";
import { BOOKS } from "./data/normalize.js";
import { useHashRoute } from "./hooks/useHashRoute.js";
import { useTheme } from "./hooks/useTheme.js";

function App() {
  const { route, navigate } = useHashRoute();
  const { theme, toggleTheme } = useTheme();

  const book = route !== "home" ? BOOKS[route] : null;

  if (book) {
    return (
      <BookView
        key={book.key}
        book={book}
        onBack={() => navigate("home")}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return <Home onOpenBook={navigate} theme={theme} onToggleTheme={toggleTheme} />;
}

export default App;
