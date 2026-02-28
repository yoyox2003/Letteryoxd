import { useState } from "react";
import Searchbar from "../Searchbar";
import MovieList from "../lists/MovieList";

const MoviePage = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="flex flex-col items-center">
      <Searchbar setSearch={setSearch} />
      {search}
      <MovieList />
    </div>
  );
};

export default MoviePage;
