import { useState } from "react";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white relative">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className=" flex items-center justify-center">
            <span className="font-bold text-lg">codebysunil-agency</span>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Portfolio</a>
          <a href="#">Pricing</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a> 
        </nav>

        {/* DESKTOP BUTTONS */}
        <div className="hidden md:flex items-center gap-3">
          <button className="bg-white text-gray-800 px-5 py-2 rounded-full text-sm cursor-pointer">
            Login
          </button>
          <button className="bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-sm cursor-pointer">
            Sign Up
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1 z-50"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-1.5" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-teal-500 text-white transition-all duration-300 ease-in-out ${
          open ? "max-h-[400px] py-6 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="flex flex-col items-center gap-4 text-sm">
          <a href="#" onClick={() => setOpen(false)}>Home</a>
          <a href="#" onClick={() => setOpen(false)}>Courses</a>
          <a href="#" onClick={() => setOpen(false)}>Careers</a>
          <a href="#" onClick={() => setOpen(false)}>Blog</a>
          <a href="#" onClick={() => setOpen(false)}>About Us</a>

          <button className="bg-white text-gray-800 px-5 py-2 rounded-full mt-2 cursor-pointer">
            Login
          </button>
          <button className="bg-white/20 px-5 py-2 rounded-full cursor-pointer">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}