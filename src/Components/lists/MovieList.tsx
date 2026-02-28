import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
}

interface TMDBResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const MovieList = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const fetchMovies = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      };

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`,
          options,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data from TMDB");
        }

        const data: TMDBResponse = await response.json();
        setMovies(data.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An Error occured");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [page]);

  // Function to handle page change
  function handlePage(direction: boolean): void {
    setPage((prevPage) => (direction ? prevPage + 1 : prevPage - 1));
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-80 items-center mb-6">
        {page > 1 ? (
          <button
            onClick={() => handlePage(false)}
            className="px-4 py-2 bg-blue-800 hover:bg-blue-900 rounded-lg transition-all duration-100 font-semibold hover:scale-105"
          >
            <FaArrowLeft></FaArrowLeft>
          </button>
        ) : (
          <div className="px-4 py-2 bg-blue-950 rounded-lg font-semibold">
            <FaArrowLeft></FaArrowLeft>
          </div>
        )}
        <p className="text-lg font-bold">Page {page}</p>
        <button
          className="px-4 py-2 bg-blue-800 hover:bg-blue-900 rounded-lg font-semibold transition-all duration-100 hover:scale-105"
          onClick={() => handlePage(true)}
        >
          <FaArrowRight></FaArrowRight>
        </button>
      </div>
      <div className="flex flex-wrap gap-4 justify-center w-[90%]">
        {movies.map((movie) => (
          <Link
            to={`/movies/${movie.id}`}
            key={movie.id}
            className="flex flex-col text-center max-w-52 transition-all duration-150 hover:scale-105 "
          >
            <img
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
              className="rounded-lg w-52 h-77 hover:shadow-lg"
            />
            <h4 className="wrap-break-word">{movie.title}</h4>
            <p>{movie.release_date.split("-")[0]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
