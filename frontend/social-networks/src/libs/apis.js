import axios from "axios";
import { axiosInstance } from "./axios";

export const signUp = async (form) => {
  try {
    const response = await axiosInstance.post("/auth/signup", form);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const login = async (form) => {
  try {
    const response = await axiosInstance.post("/auth/login", form);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const authMe = async () => {
  try {
    const response = await axiosInstance.get("/auth/me");
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const fetchUsers = async () => {
  try {
    const response = await axios.get("https://dummyjson.com/users");
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const fetchPosts = async () => {
  try {
    const response = await axios.get("https://dummyjson.com/posts");
    return response.data;
  } catch (error) {
    throw error;
  }
};
