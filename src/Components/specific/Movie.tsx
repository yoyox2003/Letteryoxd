import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  overview: string;
  runtime: number;
  genres: { id: number; name: string }[];
  popularity: number;
}

const Movie = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      };

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?language=en-US`, // change to "movieID" after done testing
          options,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch movie");
        }

        const data = await response.json();
        setMovie(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An Error occurred");
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (error) return <div className="text-center text-red-500 p-8">Error: {error}</div>;
  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (!movie) return null;

  return (
    <div className="min-h-screen relative">
      {/* Backdrop with smooth gradient fade */}
      <div
        className="absolute top-0 left-0 right-0 h-[600px] bg-cover bg-center opacity-40"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
            : "none",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Title Section */}
        <div className="pt-8 pb-8 px-8">
          <div className="max-w-[1110px] mx-auto">
            <h1 className="text-5xl font-bold drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] mb-14">
              {movie.title}
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-8 py-8">
          <div className="flex gap-8 flex-wrap md:flex-nowrap">
            {/* Poster - removed border for seamless blend */}
            <div className="shrink-0 -mt-32">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.8)] w-80 h-auto"
              />

              {/* Stats Card */}
              <div className="mt-4 bg-gray-800/60 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">Rating</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-cyan-500">
                      {movie.vote_average.toFixed(1)}
                    </span>
                    <span className="text-gray-400">/10</span>
                  </div>
                </div>

                {/* <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">Popularity</span>
                  <span className="font-semibold">{movie.popularity.toFixed(0)}</span>
                </div> */}

                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Runtime</span>
                  <span className="font-semibold">
                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </span>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="flex-1 min-w-0">
              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-4 py-2 bg-blue-800/40 border border-blue-600/50 rounded-full text-sm font-medium hover:bg-blue-700/50 transition-colors backdrop-blur-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Release Date */}
              <div className="mb-6 pb-6 border-b border-gray-700/50">
                <h3 className="text-sm uppercase text-gray-400 mb-2 font-semibold tracking-wider">
                  Release Date
                </h3>
                <p className="text-lg">{movie.release_date}</p>
              </div>

              {/* Overview */}
              <div className="mb-6">
                <h3 className="text-sm uppercase text-gray-400 mb-3 font-semibold tracking-wider">
                  Overview
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {movie.overview || "No overview available."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movie;
