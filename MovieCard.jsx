export default function MovieCard({ movie, fetchDetails }) {
  return (
    <article
      className="card"
      onClick={() => fetchDetails(movie.imdbID)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && fetchDetails(movie.imdbID)}
    >
      <div className="poster-wrap">
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
        ) : (
          <div className="no-poster">No poster available</div>
        )}
      </div>
      <div className="meta">
        <h3>{movie.Title}</h3>
        <p className="year">{movie.Year}</p>
      </div>
    </article>
  );
}
