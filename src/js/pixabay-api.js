import axios from "axios";

const API_KEY = "59129982-a99b5354680571460bbe0f3bc";
const BASE_URL = "https://pixabay.com/api/";

export async function getImagesByQuery(query, page) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: true,
    page,
    per_page: 15,
  };

  const response = await axios.get(BASE_URL, { params });
  return response.data;
}