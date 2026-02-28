import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="bg-gray-800 p-4 shadow-lg w-full">
      <div className="w-[84%] mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className=" font-bold text-2xl">
          Letter<span className="text-blue-800">yox</span>d
        </Link>

        {/* Navigation links */}
        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-blue-500 transition-colors cursor-pointer">
              Home
            </Link>
          </li>
          <li>
            <Link to="/movies" className="hover:text-blue-500 transition-colors cursor-pointer">
              Movies
            </Link>
          </li>
          <li>
            <Link to="/shows" className="hover:text-blue-500 transition-colors cursor-pointer">
              Shows
            </Link>
          </li>
          <li>
            <Link to="/account" className="hover:text-blue-500 transition-colors cursor-pointer">
              Account
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
