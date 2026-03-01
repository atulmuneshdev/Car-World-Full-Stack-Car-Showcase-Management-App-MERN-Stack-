import axios from "axios";

const server = axios.create({
  baseURL: "http://localhost:3121/api/",
  withCredentials: true, // ✅ allows cookies (JWT)
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to log the full URL
server.interceptors.request.use((config) => {
  // Use config.url directly if it's already an absolute URL
  const fullUrl = config.baseURL + (config.url.startsWith("/") ? config.url.substring(1) : config.url);
  console.log("Requesting URL:", fullUrl);
  return config;
});

export default server;