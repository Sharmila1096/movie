

export default function MovieDetail({ movie, close }) {
  return (
    <div className="modal" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={close} aria-label="Close">×</button>
        <div className="detail-grid">
          <div className="detail-poster">
            {movie.Poster && movie.Poster !== "N/A" ? (
              <img src={movie.Poster} alt={`${movie.Title} poster`} />
            ) : (
              <div className="no-poster">No poster</div>
            )}
          </div>
          <div className="detail-meta">
            <h2>{movie.Title} <span className="sub">({movie.Year})</span></h2>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Runtime:</strong> {movie.Runtime}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Plot:</strong> {movie.Plot}</p>
            <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
