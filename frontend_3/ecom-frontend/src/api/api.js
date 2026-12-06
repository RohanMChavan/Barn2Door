// import axios from "axios";

// const api = axios.create({
//     baseURL:`${import.meta.env.VITE_BACK_END_URL}/api`,
//     withCredentials: true,

// });

// export default api;
// import axios from "axios";

// const api = axios.create({
//     baseURL: "/api",   // let vite proxy handle it
//     withCredentials: true,
// });


import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true, // send cookies
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
