import "./Components/Searchbar";
import NavBar from "./Components/NavBar";
import MoviePage from "./Components/pages/MoviePage";
import ShowPage from "./Components/pages/ShowPage";
import HomePage from "./Components/pages/HomePage";
import SearchResultsPage from "./Components/pages/SearchResultsPage";
import { Footer } from "./Components/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Movie from "./Components/specific/Movie";
import Show from "./Components/specific/Show";

function App() {
  return (
    <BrowserRouter>
      <div>
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movies" element={<MoviePage />} />
            <Route path="/movies/:id" element={<Movie />} />
            <Route path="/shows" element={<ShowPage />} />
            <Route path="/shows/:id" element={<Show />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/account" element={<div>Account Page</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
