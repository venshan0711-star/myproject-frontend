import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/edit-movie.css";


const API_URL = "https://localhost:7208/api/movies";

function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({
    movieId: 0,
    title: "",
    genre: "",
    description: "",
    posterUrl: "",
    trailerUrl: "",
    releaseDate: "",
    rating: 0,
    isActive: true
  });

  const [loading, setLoading] = useState(true);

  // 🔹 Load movie by ID
  useEffect(() => {
    axios
      .get(`${API_URL}/${id}`)
      .then(res => {
        const data = res.data;

        setMovie({
          movieId: data.movieId,
          title: data.title || "",
          genre: data.genre || "",
          description: data.description || "",
          posterUrl: data.posterUrl || "",
          trailerUrl: data.trailerUrl || "",
          releaseDate: data.releaseDate
            ? data.releaseDate.split("T")[0]
            : "",
          rating: data.rating || 0,
          isActive: data.isActive ?? true
        });
      })
      .catch(() => {
        alert("Movie not found");
        navigate("/");
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  // 🔹 Input change handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setMovie(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // 🔹 Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(API_URL, {
        ...movie,
        movieId: Number(id) // ✅ VERY IMPORTANT
      });

      alert("Movie updated successfully");
      navigate("/");
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      alert("Update failed");
    }
  };

  if (loading) return <h3>Loading...</h3>;

  return (
  <div className="edit-movie-container">
    <h2>Edit Movie</h2>

    <form className="edit-movie-form" onSubmit={handleSubmit}>
      <input name="title" value={movie.title} onChange={handleChange} placeholder="Title" />
      <input name="genre" value={movie.genre} onChange={handleChange} placeholder="Genre" />

      <textarea
        name="description"
        value={movie.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <input
        name="posterUrl"
        value={movie.posterUrl}
        onChange={handleChange}
        placeholder="Poster URL"
      />

      <input
        name="trailerUrl"
        value={movie.trailerUrl}
        onChange={handleChange}
        placeholder="Trailer URL"
      />

      <input
        type="date"
        name="releaseDate"
        value={movie.releaseDate}
        onChange={handleChange}
      />

      <label>
        <input
          type="checkbox"
          name="isActive"
          checked={movie.isActive}
          onChange={handleChange}
        />
        Active
      </label>

      <button type="submit">Update Movie</button>
    </form>
  </div>
);

}

export default EditMovie;
