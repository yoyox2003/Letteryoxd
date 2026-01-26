const Searchbar = () => {
  return (
    <div>
      <input
        type="text"
        className="bg-gray-800 w-96 px-6 py-3 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 focus:outline-none focus:scale-105 focus:shadow-lg focus:shadow-blue-500/50"
        placeholder="Start Searching"
      />
    </div>
  );
};

export default Searchbar;
