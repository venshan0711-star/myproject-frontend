import axios from "../../api/axios";

export const fetchMoviesAPI = async () => {
  const response = await axios.get("/movies");
  return response.data;
};
