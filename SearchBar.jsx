export default function SearchBar({ query, setQuery, handleSearch }) {
  return (
    <form className="search" onSubmit={handleSearch}>
      <input
        placeholder="Search movies (e.g., Inception, Batman)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
