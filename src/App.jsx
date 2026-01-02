import { BrowserRouter, Routes, Route } from "react-router-dom";
import Movies from "./pages/movies";
import Navbar from "./components/Navbar";
import MovieDetails from "./pages/MovieDetails";
import AddMovie from "./pages/AddMovie";
import EditMovie from "./pages/EditMovie";



function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Movies />} />
    
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/add-movie" element={<AddMovie />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
<Route path="/edit-movie/:id" element={<EditMovie />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
