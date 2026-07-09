import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const Navbar = ({ setShowLogin, setIsSignup }) => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/rooms" },
    { name: "Experience", path: "/experience" },
    { name: "About", path: "/about" },
  ];

  const [user, setUser] = React.useState(null);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${
        isScrolled ? "bg-white/80 backdrop-blur-lg shadow-md py-3 md:py-4 text-gray-700" : "py-4 md:py-6"
      }`}
    >
      <Link to="/">
        <img src={assets.logo} alt="Logo" className={`h-9 ${isScrolled ? "invert opacity-80" : ""}`} />
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, index) => (
          <Link key={index} to={link.path} className={`group flex flex-col gap-0.5 ${isScrolled ? "text-gray-700" : "text-white"}`}>
            {link.name}
            <div className={`h-0.5 w-0 group-hover:w-full transition-all duration-300 ${isScrolled ? "bg-gray-700" : "bg-white"}`} />
          </Link>
        ))}
      </div>

      {/* Desktop Auth */}
      <div className="hidden md:flex items-center gap-4">
        <img src={assets.searchIcon} alt="Search" className={`h-7 ${isScrolled ? "invert" : ""}`} />
        {user ? (
          <button onClick={() => signOut(auth)} className="bg-red-500 text-white px-6 py-2 rounded-full text-sm">Logout</button>
        ) : (
          <>
            <button onClick={() => { setIsSignup(false); setShowLogin(true); }} className="bg-black text-white px-6 py-2 rounded-full text-sm">Login</button>
            <button onClick={() => { setIsSignup(true); setShowLogin(true); }} className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm">Sign Up</button>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <img src={assets.menuIcon} alt="Menu" onClick={() => setIsMenuOpen(true)} className={`h-6 cursor-pointer ${isScrolled ? "invert" : ""}`} />
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-8 transition-all duration-500 z-50 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <button className="absolute top-8 right-8" onClick={() => setIsMenuOpen(false)}>
          <img src={assets.closeIcon} alt="Close" className="h-8" />
        </button>

        {navLinks.map((link, index) => (
          <Link key={index} to={link.path} className="text-2xl font-semibold text-gray-800" onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </Link>
        ))}

        {/* Mobile Auth Buttons */}
        {user ? (
          <button onClick={() => { signOut(auth); setIsMenuOpen(false); }} className="bg-red-500 text-white px-8 py-3 rounded-full">Logout</button>
        ) : (
          <div className="flex flex-col gap-4">
            <button onClick={() => { setIsSignup(false); setShowLogin(true); setIsMenuOpen(false); }} className="bg-black text-white px-8 py-3 rounded-full">Login</button>
            <button onClick={() => { setIsSignup(true); setShowLogin(true); setIsMenuOpen(false); }} className="bg-blue-600 text-white px-8 py-3 rounded-full">Sign Up</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;