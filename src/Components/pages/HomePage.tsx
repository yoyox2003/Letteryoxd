import { useState, useEffect, useRef } from "react";
import Searchbar from "../Searchbar";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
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

interface Show {
  id: number;
  name: string; // Note: movies use 'title', shows use 'name'
  original_name: string;
  poster_path: string | null; // Nullable if no poster exists
  first_air_date: string; // Format: "yyyy-mm--dd"
  vote_average: number;
}

interface ITmdbResponse {
  page: number;
  results: Show[];
  total_pages: number;
  total_results: number;
}
const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const movieScrollRef = useRef<HTMLDivElement>(null);
  const showScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      };

      try {
        const responseMovie = await fetch(
          `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${1}`,
          options,
        );
        const responseShow = await fetch(
          `https://api.themoviedb.org/3/tv/popular?language=en-US&page=${1}`,
          options,
        );
        if (!responseMovie.ok) {
          throw new Error("Failed to fetch movies from TMDB");
        }
        if (!responseShow.ok) {
          throw new Error("Failed to fetch shows from TMDB");
        }
        const dataMovie: TMDBResponse = await responseMovie.json();
        const dataShow: ITmdbResponse = await responseShow.json();
        setMovies(dataMovie.results);
        setShows(dataShow.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An Error occured");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const scrollMovies = (direction: "left" | "right") => {
    if (movieScrollRef.current) {
      const scrollAmount = 400; // Can change value to get desired scroll distance
      const newScrollPosition =
        direction === "left"
          ? movieScrollRef.current.scrollLeft - scrollAmount
          : movieScrollRef.current.scrollLeft + scrollAmount;

      movieScrollRef.current.scrollTo({ left: newScrollPosition, behavior: "smooth" });
    }
  };

  const scrollShows = (direction: "left" | "right") => {
    if (showScrollRef.current) {
      const scrollAmount = 400;
      const newScrollPosition =
        direction === "left"
          ? showScrollRef.current.scrollLeft - scrollAmount
          : showScrollRef.current.scrollLeft + scrollAmount;

      showScrollRef.current.scrollTo({ left: newScrollPosition, behavior: "smooth" });
    }
  };

  if (error) return <div>{error}</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center">
      <Searchbar />

      {/* Movies to be scrolled horizontally */}
      <div className="flex flex-col w-[82%] mb-10">
        <p className="uppercase w-full text-blue-100 border-b">Popular Movies this week</p>

        <div className="relative group">
          <button
            onClick={() => scrollMovies("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100  transition-all duration-250 hover:scale-[110%]"
          >
            <FaChevronLeft size={20} />
          </button>
          <div
            className="flex gap-4 overflow-x-auto pt-4 custom-scrollbar overflow-hidden"
            ref={movieScrollRef}
          >
            {movies.map((movie) => (
              <Link
                to={`/movies/${movie.id}`}
                key={movie.id}
                className="flex flex-col shrink-0 items-center transition-all duration-250 hover:scale-[103%]"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                  className="w-48 h-72 object-cover rounded-lg"
                />
                <h4 className="wrap-break-words w-48 text-center">{movie.title}</h4>
                <p>{movie.release_date.split("-")[0]}</p>
              </Link>
            ))}
          </div>
          <button
            onClick={() => scrollMovies("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100  transition-all duration-250 hover:scale-[110%]"
          >
            <FaChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Shows to be scrolled horizontally */}
      <div className="flex flex-col w-[82%] mb-4">
        <p className="uppercase w-full text-blue-100 border-b">Popular shows this week</p>

        <div className="relative group">
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-250 hover:scale-[110%]"
            onClick={() => scrollShows("left")}
          >
            <FaChevronLeft />
          </button>
          <div
            className="flex gap-4 overflow-x-auto pt-4 custom-scrollbar overflow-hidden"
            ref={showScrollRef}
          >
            {shows.map((show) => (
              <Link
                to={`/shows/${show.id}`}
                key={show.id}
                className="flex flex-col items-center shrink-0 transition-all duration-250 hover:scale-[103%]"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w200${show.poster_path}`}
                  alt={show.name}
                  className="w-48 h-72 object-cover rounded-lg"
                />
                <h4 className="wrap-break-word w-48 text-center">{show.name}</h4>
                <p>{show.first_air_date.split("-")[0]}</p>
              </Link>
            ))}
          </div>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-250 hover:scale-[110%]"
            onClick={() => scrollShows("right")}
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
