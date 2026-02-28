import { useState } from "react";
import { ShowList } from "../lists/ShowList";
import Searchbar from "../Searchbar";

const ShowPage = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="flex flex-col items-center">
      <Searchbar setSearch={setSearch} />
      {search}
      <ShowList />
    </div>
  );
};

export default ShowPage;
