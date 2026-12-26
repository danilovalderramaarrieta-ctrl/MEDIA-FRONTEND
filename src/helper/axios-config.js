import axios from "axios";

// La dirección del backend se define en la variable REACT_APP_API_URL (archivo .env).
// Si no está definida, se usa el servidor publicado del proyecto.
const axiosInstance = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'https://backend-media-53fm.onrender.com'
});

export {
    axiosInstance
};
