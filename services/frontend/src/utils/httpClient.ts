import axios from "axios";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  headers: {
	"Content-Type": "application/json",
  },
  withCredentials: true,
});

export default httpClient;
