const API_KEY = "34da541f43eacba8c59dcda0cd1af482";
const BASE_URL = "https://api.themoviedb.org/3";

// https://api.themoviedb.org/3/discover/movie?api-key=34da541f43eacba8c59dcda0cd1af482

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};