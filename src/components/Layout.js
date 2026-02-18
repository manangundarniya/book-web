import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "./Button";

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-blue-600 rounded-xl shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-text-main tracking-tight leading-none group-hover:text-primary transition-colors">
                  Attraction<span className="text-primary">Booker</span>
                </span>
                <span className="text-[10px] text-gray-400 font-medium tracking-widest uppercase leading-none mt-0.5">Explore the World</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                to="/"
                className={`font-medium ${isActive("/") ? "text-primary" : "text-text-body hover:text-primary"} transition-colors`}
              >
                Home
              </Link>
              <Link
                to="/attractions"
                className={`font-medium ${isActive("/attractions") ? "text-primary" : "text-text-body hover:text-primary"} transition-colors`}
              >
                Attractions
              </Link>
              <Link
                to="/combos"
                className={`font-medium ${isActive("/combos") ? "text-primary" : "text-text-body hover:text-primary"} transition-colors`}
              >
                Combos & Deals
              </Link>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <span className="text-text-body text-sm font-medium">
                USD ($)
              </span>

              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>

              <Link to="/register">
                <Button variant="primary" size="sm">
                  Sign up
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-text-body hover:text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t py-4 px-4 flex flex-col gap-4 shadow-lg absolute w-full left-0">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/attractions" onClick={() => setIsMobileMenuOpen(false)}>
              Attractions
            </Link>
            <Link to="/combos" onClick={() => setIsMobileMenuOpen(false)}>
              Combos
            </Link>

            <div className="flex gap-4 mt-2">
              <Link
                to="/login"
                className="w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Button variant="ghost" size="sm" fullWidth>
                  Log in
                </Button>
              </Link>

              <Link
                to="/register"
                className="w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Button variant="primary" size="sm" fullWidth>
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-text-main text-white pt-16 pb-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <Link to="/" className="flex items-center gap-3 group mb-4">
                <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-blue-600 rounded-xl shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold text-white tracking-tight leading-none group-hover:text-primary transition-colors">
                    Attraction<span className="text-primary">Booker</span>
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium tracking-widest uppercase leading-none mt-0.5">Explore the World</span>
                </div>
              </Link>

              <p className="text-gray-400 text-sm">
                Discover and book the best experiences worldwide.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Discover</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li><Link to="/attractions" className="hover:text-white">Attractions</Link></li>
                <li><Link to="/combos" className="hover:text-white">Combos & Deals</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Support</h4>

              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link to="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/help" className="hover:text-white">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-white">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-white">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Experience the Extraordinary</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                AttractionBooker is your premier gateway to the world's most iconic experiences. 
                From the heights of the Burj Khalifa to the depths of the Louvre, we connect global travelers 
                with local wonders. Our mission is to make booking seamless, secure, and exciting, ensuring 
                that your journey starts perfectly. Join millions of happy travelers and discover the story 
                behind every destination.
              </p>
            </div>
          </div>

          <div className="border-t pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} AttractionBooker
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
