import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_TRAIN_API_URL,
  headers: { Accept: "application/json" },
});
