import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Show {
  id: number;
  name: string; // Note: movies use 'title', shows use 'name'
  overview: string;
  original_name: string;
  genres: { id: number; name: string }[];
  poster_path: string | null; // Nullable if no poster exists
  backdrop_path: string | null;
  first_air_date: string; // Format: "yyyy-mm--dd"
  last_air_date: string;
  in_production: boolean;
  vote_average: number;
  tagline: string | null; // Catchphrase of the show
  number_of_seasons: number;
  number_of_episodes: number;
}

const Show = () => {
  const { id } = useParams<{ id: string }>();
  const [show, setShow] = useState<Show | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchShow = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      };

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/tv/${id}?language=en-US`,
          options,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch show");
        }

        const data = await response.json();
        setShow(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occured");
      } finally {
        setLoading(false);
      }
    };
    fetchShow();
  }, [id]);

  if (error) return <div>Error: {error}</div>;
  if (loading) return <div>Loading...</div>;
  if (!show) return null;

  return (
    <div className="min-h-screen relative">
      {/* Backdrop with smooth gradient fade */}
      <div
        className="absolute top-0 left-0 right-0 h-[600px] bg-cover bg-center opacity-40"
        style={{
          backgroundImage: show.backdrop_path
            ? `url(https://image.tmdb.org/t/p/original${show.backdrop_path})`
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
          <div className="max-w-[1120px] mx-auto">
            <h1 className="text-5xl font-bold drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] mb-14">
              {show.name}
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-8 py-8">
          <div className="flex gap-8 flex-wrap md:flex-nowrap">
            {/* Poster - removed border for seamless blend */}
            <div className="shrink-0 -mt-32">
              <img
                src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                alt={show.name}
                className="rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.8)] w-80 h-auto"
              />

              {/* Stats Card */}
              <div className="mt-4 bg-gray-800/60 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">Rating</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-cyan-500">
                      {show.vote_average.toFixed(1)}
                    </span>
                    <span className="text-gray-400">/10</span>
                  </div>
                </div>

                {/* <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">Popularity</span>
                  <span className="font-semibold">{show.popularity.toFixed(0)}</span>
                </div> */}

                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">Seasons</span>
                  <span className="font-semibold">{show.number_of_seasons}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Episodes</span>
                  <span className="font-semibold">{show.number_of_episodes}</span>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="flex-1 min-w-0">
              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {show.genres.map((genre) => (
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
                <p className="text-lg">{show.first_air_date}</p>
              </div>

              {/* Overview */}
              <div className="mb-6">
                <h3 className="text-sm uppercase text-gray-400 mb-3 font-semibold tracking-wider">
                  Overview
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {show.overview || "No overview available."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Show;
