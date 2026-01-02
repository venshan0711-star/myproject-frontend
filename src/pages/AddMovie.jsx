import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/addMovie.css";

const AddMovie = () => {
  const navigate = useNavigate();
  

  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    description: "",
    posterUrl: "",
    trailerUrl: "",
    releaseDate: ""
  });

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://localhost:7208/api/movies", movie);
      alert("Movie added successfully");
      navigate("/movies");
    } catch (err) {
      console.error(err);
      alert("Error adding movie");
    }
  };

  return (
    <div className="add-movie-wrapper">
      <h2>🎬 Add New Movie</h2>

      <form onSubmit={handleSubmit} className="movie-form">

        {/* ROW 1 */}
        <div className="form-row">
          <div className="form-group">
            <label>Title</label>
            <input
              name="title"
              value={movie.title}
              onChange={handleChange}
              placeholder="Movie title"
              required
            />
          </div>

          <div className="form-group">
            <label>Genre</label>
            <input
              name="genre"
              value={movie.genre}
              onChange={handleChange}
              placeholder="Action, Drama..."
              required
            />
          </div>

          <div className="form-group">
            <label>Release Date</label>
            <input
              type="date"
              name="releaseDate"
              value={movie.releaseDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* ROW 2 */}
        <div className="form-row">
          <div className="form-group">
            <label>Poster URL</label>
            <input
              name="posterUrl"
              value={movie.posterUrl}
              onChange={handleChange}
              placeholder="https://image..."
            />
          </div>

          <div className="form-group">
            <label>Trailer URL</label>
            <input
              name="trailerUrl"
              value={movie.trailerUrl}
              onChange={handleChange}
              placeholder="https://youtube..."
            />
          </div>
        </div>

        {/* ROW 3 */}
        <div className="form-row full">
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={movie.description}
              onChange={handleChange}
              rows="4"
              placeholder="Movie description..."
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="form-actions">
        <button
  type="button"
  className="back-btn"
  onClick={() => navigate("/movies")}
>
  ← Back
</button>

          <button type="submit" className="save-btn">
            💾 Save Movie
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddMovie;
