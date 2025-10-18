import { useState } from "react";
import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="flex items-center justify-around py-4 px-6 text-sm font-semibold font-poppins text-shadow-sm shadow-sm relative">
      <div>
        <img src={logo} alt="Nike logo" className="h-10 w-auto" />
      </div>
      <nav className="hidden md:flex gap-8 tracking-wide">
        <a href="#" className="hover:text-red-600 transition-colors">
          MENU
        </a>
        <a href="#" className="hover:text-red-600 transition-colors">
          LOCATION
        </a>
        <a href="#" className="hover:text-red-600 transition-colors">
          ABOUT
        </a>
        <a href="#" className="hover:text-red-600 transition-colors">
          CONTACT
        </a>
      </nav>
      <button className="hidden md:inline bg-primary text-white px-5 py-2 rounded font-semibold cursor-pointer hover:bg-red-700 transition">
        Login
      </button>

      <div className="md:hidden flex items-center gap-3">
        <button className="bg-primary text-white font-poppins px-4 py-2 rounded font-semibold text-sm cursor-pointer hover:bg-red-700 transition">
          Login
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gray-700 cursor-pointer"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {menuOpen && (
        <div className=" absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center gap-4 py-6 text-gray-700 font-medium md:hidden z-50">
          <a href="#" className="hover:text-primary transition">
            Menu
          </a>
          <a href="#" className="hover:text-primary transition">
            Location
          </a>
          <a href="#" className="hover:text-primary transition">
            About
          </a>
          <a href="#" className="hover:text-primary transition">
            Contact
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
