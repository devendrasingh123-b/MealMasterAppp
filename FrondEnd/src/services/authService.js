import axios from "axios";

const BASE_URL = "https://smarthomemanager.onrender.com/api/auth";

export async function signup(data) {
  try {
    const res = await axios.post(`${BASE_URL}/signup`, data);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

export async function login(data) {
  try {
    const res = await axios.post(`${BASE_URL}/login`, data);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}
