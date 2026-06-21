import axios from "axios";

// const API_URL = "/api/tasks";
const API_URL = import.meta.env.VITE_API_URL;

export const getTasks = () => axios.get(API_URL);

export const createTask = (title) => axios.post(API_URL, { title });

export const updateTask = (id, data) => axios.put(`${API_URL}/${id}`, data);

export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);
