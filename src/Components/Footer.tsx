export const Footer = () => {
  return (
    <footer className="bg-[#131b2f] border-t border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-col items-center justify-center gap-2">
          {/* TMDB Attribution */}
          <div className="flex flex-col items-center gap-1 text-center">
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"
                alt="TMDB Logo"
                className="h-5 w-auto"
              />
            </a>
            <p className="text-xs text-gray-400 max-w-md">
              This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Letteryoxd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
