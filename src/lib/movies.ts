import { MoviesData, Movie } from "./types";
import moviesJson from "./movies.json";

const data = moviesJson as MoviesData;

export function getAllMovies(): Movie[] {
  return data.movies;
}

export function getMovieByIndex(index: number): Movie | undefined {
  return data.movies[index];
}

export function searchMovies(query: string): Movie[] {
  if (!query.trim()) return data.movies;
  const q = query.toLowerCase().trim();
  return data.movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}
