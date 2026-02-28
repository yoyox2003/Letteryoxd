import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Searchbar from "../Searchbar";

interface SearchResult {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type: string;
}

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [movies, setMovies] = useState<SearchResult[]>([]);
  const [shows, setShows] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query.trim()) {
        setLoading(false);
        return;
      }

      setLoading(true);
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      };

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
          options,
        );

        if (response.ok) {
          const data = await response.json();
          const movieResults = data.results.filter((r: SearchResult) => r.media_type === "movie");
          const showResults = data.results.filter((r: SearchResult) => r.media_type === "tv");
          setMovies(movieResults);
          setShows(showResults);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  if (loading) {
    return <div className="text-center p-8 text-xl">Loading results...</div>;
  }

  return (
    <div className="w-[84%] mx-auto pb-8">
      {/* Searchbar */}
      <div className="mb-4 flex justify-center">
        <Searchbar />
      </div>

      <h1 className="text-3xl font-bold mb-6">
        Search Results for: <span className="text-blue-500">"{query}"</span>
      </h1>

      {/* Movies Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Movies ({movies.length})
        </h2>
        {movies.length === 0 ? (
          <p className="text-gray-400">No movies found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {movies.map((movie) => (
              <Link
                key={movie.id}
                to={`/movies/${movie.id}`}
                className="block transition-transform duration-300 hover:scale-105"
              >
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title || "Movie poster"}
                    className="w-full rounded-lg shadow-lg"
                    onError={(e) => {
                      console.log("Image failed to load:", movie.title);
                      e.currentTarget.src =
                        "https://via.placeholder.com/500x750/1f2937/9ca3af?text=No+Image";
                    }}
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gray-800 flex items-center justify-center rounded-lg">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}
                <p className="mt-2 text-sm font-semibold break-words">{movie.title}</p>
                <p className="text-sm text-gray-400">{movie.release_date?.split("-")[0]}</p>
                <p className="text-sm text-yellow-500">⭐ {movie.vote_average.toFixed(1)}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* TV Shows Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">
          TV Shows ({shows.length})
        </h2>
        {shows.length === 0 ? (
          <p className="text-gray-400">No TV shows found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {shows.map((show) => (
              <Link
                key={show.id}
                to={`/shows/${show.id}`}
                className="block transition-transform duration-300 hover:scale-105"
              >
                {show.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                    alt={show.name || "Show poster"}
                    className="w-full rounded-lg shadow-lg"
                    onError={(e) => {
                      console.log("Image failed to load:", show.name);
                      e.currentTarget.src =
                        "https://via.placeholder.com/500x750/1f2937/9ca3af?text=No+Image";
                    }}
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gray-800 flex items-center justify-center rounded-lg">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}
                <p className="mt-2 text-sm font-semibold break-words">{show.name}</p>
                <p className="text-sm text-gray-400">{show.first_air_date?.split("-")[0]}</p>
                <p className="text-sm text-yellow-500">⭐ {show.vote_average.toFixed(1)}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default SearchResultsPage;
