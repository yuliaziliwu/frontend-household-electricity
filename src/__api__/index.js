// import Mock from "./mock";

// import "./db/auth";
// import "./db/ecommerce";
// import "./db/notification";

// Mock.onAny().passThrough();

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;