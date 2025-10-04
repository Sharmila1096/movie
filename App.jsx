import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";

const OMDB_API_KEY = "589bcb80"; 

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResults([]);
    setSelected(null);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(
          query
        )}&type=movie`
      );
      const data = await res.json();
      if (data.Response === "True") setResults(data.Search);
      else setError(data.Error || "No results found");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

 
  async function fetchDetails(imdbID) {
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`
      );
      const data = await res.json();
      if (data.Response === "True") setSelected(data);
      else setError(data.Error || "Could not load movie details");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🎬 Movie Search</h1>
        <SearchBar query={query} setQuery={setQuery} handleSearch={handleSearch} />
      </header>

      <main className="main">
        {loading && <div className="info">Loading…</div>}
        {error && <div className="error">{error}</div>}
        <MovieList results={results} fetchDetails={fetchDetails} />
      </main>

      {selected && <MovieDetail movie={selected} close={() => setSelected(null)} />}
      <footer className="footer">Powered by OMDb API</footer>
    </div>
  );
}
