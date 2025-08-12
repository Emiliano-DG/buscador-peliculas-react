import { useState } from "react";
import { useFetch } from "./hooks/useFetch";

export const BuscadorPeliculas = () => {
  const [query, setQuery] = useState("");
  const [url, setUrl] = useState(null);

  const key_api = "cd83e084";

  const { data, errors } = useFetch(url);

  const handlePelicula = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setUrl(
      `https://www.omdbapi.com/?apikey=${key_api}&s=${encodeURIComponent(
        query
      )}`
    );
  };

  return (
    <div className="container">
      <h1>Buscador de Peliculas</h1>
      <form onSubmit={handlePelicula}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar pelicula...."
        />
        <button type="submit">Buscar</button>
      </form>

      {errors && <p>Error:{errors.message}</p>}
      {data?.Response === "False" && (
        <p className="no-results">
          No se encontraron películas con ese título.
        </p>
      )}
      {data && data.Search && (
        <div className="movie-list">
          {data.Search.map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              <h2>{movie.Title}</h2>
              <p>Fecha de lanzamiento: {movie.Year}</p>
              <img src={movie.Poster} alt="" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
