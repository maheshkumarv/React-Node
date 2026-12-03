import axios from "axios";

require("dotenv").config();

const instance = axios.create({
  baseURL:
    process.env.REACT_APP_ENV === "local"
      ? "http://localhost:5001/api"
      : "https://your-production-api.com/api",
});

instance.interceptors.request.use((config) => {
  const configuration = config;
  configuuration.params = { ...configuration.params };
  return configuration;
});
