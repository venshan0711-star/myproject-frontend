import axios from "axios";

const instance = axios.create({
  baseURL: "https://localhost:7208/api", // backend port
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;
