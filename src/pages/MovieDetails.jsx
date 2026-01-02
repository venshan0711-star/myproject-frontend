import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../assets/movie-details.css";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = "https://localhost:7208/api/movies";

  useEffect(() => {
    axios
      .get(`${API_URL}/${id}`)
      .then(res => setMovie(res.data))
      .catch(() => alert("Movie not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this movie?")) return;

    await axios.delete(`${API_URL}/${id}`);
    alert("Movie deleted");
    navigate("/");
  };

  if (loading) return <h3>Loading...</h3>;
  if (!movie) return <h3>Movie not found</h3>;

  return (
    <div className="movie-details-container">
      <img
        src={movie.posterUrl && movie.posterUrl !== "string"
          ? movie.posterUrl
          : "/no-image.png"}
        alt={movie.title}
        className="movie-details-poster"
      />

      <div className="movie-details-info">
        <h2>{movie.title}</h2>
        <p><b>Genre:</b> {movie.genre}</p>
        <p><b>Description:</b> {movie.description}</p>
        <p><b>Release Date:</b> {movie.releaseDate?.split("T")[0]}</p>

        {movie.trailerUrl && (
          <a href={movie.trailerUrl} target="_blank" rel="noreferrer">
            Watch Trailer
          </a>
        )}

        <div className="movie-details-actions">
          <Link to={`/edit-movie/${movie.movieId}`}>
            <button>Edit</button>
          </Link>

          <button onClick={handleDelete} className="delete-btn">
            Delete
          </button>

          <button onClick={() => navigate("/")}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
