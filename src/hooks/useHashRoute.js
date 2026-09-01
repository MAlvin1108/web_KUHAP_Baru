import { useEffect, useState } from "react";

// Minimal hash router: "#/" -> home, "#/kuhp", "#/kuhap".
// Keeps the browser back button and shareable links working without
// pulling in a routing library for a two-screen app.

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [book] = raw.split("?");
  if (book === "kuhp" || book === "kuhap") return book;
  return "home";
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (next) => {
    window.location.hash = next === "home" ? "/" : `/${next}`;
  };

  return { route, navigate };
}
