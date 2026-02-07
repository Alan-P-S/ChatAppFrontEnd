import axios from 'axios';


export const axiosInstance = axios.create({
    baseURL:"https://chatappbackend-1-1sbe.onrender.com/api",
    withCredentials:true
}) 