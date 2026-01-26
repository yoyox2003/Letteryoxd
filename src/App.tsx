// import { useState } from "react";
import "./Components/Searchbar";
import Searchbar from "./Components/Searchbar";

function App() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-center mt-4 font-bold text-5xl mb-10 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
        Letter<span className="text-blue-800">yox</span>d
      </h1>
      <Searchbar />
    </div>
  );
}

export default App;
