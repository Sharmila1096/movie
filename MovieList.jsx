
import MovieCard from "./MovieCard";

export default function MovieList({ results, fetchDetails }) {
  if (!results.length) return <div className="info">Try searching for a movie above.</div>;

  return (
    <div className="grid">
      {results.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} fetchDetails={fetchDetails} />
      ))}
    </div>
  );
}
