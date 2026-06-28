'use client';

import { useState, useEffect, useCallback } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav
        aria-label="Main navigation"
        className={`max-w-7xl mx-auto px-6 py-4 flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'glass backdrop-blur-xl bg-black/40 border-b border-white/10'
            : 'glass'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2" aria-label="NextGen AI Home">
          <div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-white font-bold">N</span>
          </div>
          <span className="text-xl font-bold">NextGen AI</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8" role="navigation" aria-label="Primary">
          <a href="#features" className="text-gray-300 hover:text-white transition-all">Features</a>
          <a href="#pricing" className="text-gray-300 hover:text-white transition-all">Pricing</a>
          <a href="#testimonials" className="text-gray-300 hover:text-white transition-all">Testimonials</a>
          <a href="#" className="text-gray-300 hover:text-white transition-all">Docs</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition-all">Sign In</button>
          <button className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-2.5 rounded-xl font-semibold hover-glow transition-all">
            Start Free Trial
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span
            aria-hidden="true"
            className={`w-6 h-0.5 bg-white transition-transform duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            aria-hidden="true"
            className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            aria-hidden="true"
            className={`w-6 h-0.5 bg-white transition-transform duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden glass border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
            <a
              href="#features"
              className="text-gray-300 hover:text-white transition-all py-2"
              onClick={closeMenu}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white transition-all py-2"
              onClick={closeMenu}
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-white transition-all py-2"
              onClick={closeMenu}
            >
              Testimonials
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-all py-2"
              onClick={closeMenu}
            >
              Docs
            </a>
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <button className="text-gray-300 hover:text-white transition-all text-left py-2">
                Sign In
              </button>
              <button className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 rounded-xl font-semibold hover-glow transition-all w-full">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
