import { useState } from "react";
import logo from "/src/assets/logo.svg";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Bookmark, Search } from "lucide-react";

export default function NavbarComponents() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleKeyDown = (e) => {
    if (e.key !== "Enter") return;
    if (query.trim() !== "") {
      navigate(`/library?search=${encodeURIComponent(query)}`);
      setQuery("");
    } else {
      navigate(`/library`);
    }
  };

  return (
    <nav className="z-50 flex items-center justify-center px-6 py-6 md:py-10 bg-darker text-dominant sticky top-0 font-plus-jakarta">
      <div className="flex justify-between gap-4 items-center w-[90vw] md:w-[70vw]">
        {/* Logo */}
        <Link
          to="/"
          className="w-[clamp(120px,8vw,140px)] clickable hidden md:block hover:scale-110 transition-all duration-300"
        >
          <img src={logo} alt="logo" />
        </Link>

        {/* Search bar */}
        <div className="flex items-center bg-white rounded-full overflow-hidden w-full md:max-w-lg">
          <Search className="text-gray-400 ml-3" size={18} />
          <input
            type="text"
            value={query}
            placeholder="Cari Judul Buku, Penulis...."
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3 py-2 text-gray-700 focus:outline-none placeholder:text-sm md:placeholder:text-base"
          />
        </div>

        {/* Tombol Toggle Menu (Mobile) */}
        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        <ul
          className={`absolute lg:static top-full left-0 w-full lg:w-auto bg-darker text-dominant font-medium flex flex-col lg:flex-row items-center gap-4 lg:gap-6 py-6 lg:py-0 shadow-md lg:shadow-none transition-all duration-300 ease-in-out ${
            isOpen ? "flex" : "hidden lg:flex"
          }`}
        >
          <li className="clickable">
            <Link
              to="/library"
              className="block px-4 py-2 hover:scale-110 transition-all duration-300"
            >
              Library
            </Link>
          </li>
          <li className="clickable">
            <Link
              to="/bookmark"
              className="flex items-center justify-center gap-2 px-4 py-2 hover:scale-110 transition-all duration-300"
            >
              <Bookmark size={16} /> <span>Bookmark</span>
            </Link>
          </li>
          <li className="clickable">
            <Link
              to="/about"
              className="inline-block px-4 py-2 bg-primary text-secondary rounded-full text-nowrap hover:scale-110 transition-all duration-300"
            >
              About Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
