import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../assets/movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "https://localhost:7208/api/movies";
  

  // 🔹 Load movies
  useEffect(() => {
    axios
      .get(API_URL)
      .then(res => {
        setMovies(res.data);
      })
      .catch(err => {
        console.error("API ERROR:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  // 🔹 Delete movie
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this movie?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setMovies(prev => prev.filter(m => m.movieId !== id));
    } catch (err) {
      console.error("DELETE ERROR:", err);
      alert("Delete failed");
    }
  };

  if (loading) return <h3>Loading...</h3>;
  if (!movies || movies.length === 0) return <h3>Movies not found</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Movies</h2>

      <Link to="/add-movie" className="add-movie-btn">
        ➕ Add Movie
      </Link>

      <div className="movies-grid">
        {movies.map(movie => (
          <div key={movie.movieId} className="movie-card">
            <img
              src={
                movie.posterUrl && movie.posterUrl !== "string"
                  ? movie.posterUrl
                  : "/no-image.png"
              }
              alt={movie.title}
              className="movie-poster"
            />

            <div className="movie-title">{movie.title}</div>
            <div className="movie-genre">{movie.genre}</div>

            <div className="movie-actions">
              <Link to={`/movies/${movie.movieId}`} className="btn view">
                View
              </Link>

              <Link
                to={`/edit-movie/${movie.movieId}`}
                className="btn edit"
              >
                Edit
              </Link>

              <button
                className="btn delete"
                onClick={() => handleDelete(movie.movieId)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
