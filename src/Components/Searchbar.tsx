import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface SearchResult {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  media_type: string;
}

const Searchbar = () => {
  const [input, setInput] = useState<string>("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const navigate = useNavigate();

  function handleSearch(): void {
    if (input.trim()) {
      navigate(`/search?query=${encodeURIComponent(input)}`);
      setShowDropdown(false);
    }
  }

  function handleInput(event: React.ChangeEvent<HTMLInputElement>): void {
    const value = event.target.value;
    setInput(value);
    setShowDropdown(value.trim().length > 0);
  }

  function handleKeyPress(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") {
      handleSearch();
    }
  }

  function handleResultClick(result: SearchResult): void {
    if (result.media_type === "movie") {
      navigate(`/movies/${result.id}`);
    } else if (result.media_type === "tv") {
      navigate(`/shows/${result.id}`);
    }
    setInput("");
    setShowDropdown(false);
  }

  useEffect(() => {
    if (input.trim().length === 0) {
      return;
    }

    const fetchResults = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      };

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(input)}&include_adult=false&language=en-US&page=1`,
          options,
        );

        if (response.ok) {
          const data = await response.json();
          setResults(
            data.results
              .filter((r: SearchResult) => r.media_type === "movie" || r.media_type === "tv")
              .slice(0, 5),
          );
        }
      } catch (error) {
        console.error("Search error:", error);
      }
    };

    const debounce = setTimeout(fetchResults, 300);
    return () => clearTimeout(debounce);
  }, [input]);

  return (
    <div className="relative">
      <div className="bg-gray-800 w-96 px-6 py-3 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 focus:outline-none focus:scale-105 focus:shadow-lg focus:shadow-blue-500/50 mb-8 mt-4">
        <input
          type="text"
          value={input}
          className="focus:outline-none w-[90%] mr-4 bg-transparent"
          placeholder="Start Searching"
          onChange={handleInput}
          onKeyPress={handleKeyPress}
        />
        <button onClick={handleSearch} className="cursor-pointer">
          <FaSearch></FaSearch>
        </button>
      </div>

      {/* Dropdown */}
      {showDropdown && results.length > 0 && (
        <div className="absolute top-full left-0 w-96 bg-gray-800 rounded-lg shadow-lg max-h-80 overflow-y-auto z-50 -mt-5">
          {results.map((result) => (
            <div
              key={result.id}
              onClick={() => handleResultClick(result)}
              className="flex items-center gap-3 p-3 hover:bg-gray-700 cursor-pointer border-b border-gray-700 last:border-b-0"
            >
              <img
                src={
                  result.poster_path
                    ? `https://image.tmdb.org/t/p/w92${result.poster_path}`
                    : "https://via.placeholder.com/92x138?text=No+Image"
                }
                alt={result.title || result.name}
                className="w-12 h-18 object-cover rounded"
              />
              <div>
                <p className="font-semibold text-white">{result.title || result.name}</p>
                <p className="text-sm text-gray-400 capitalize">
                  {result.media_type === "tv" ? "TV Show" : "Movie"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Searchbar;
