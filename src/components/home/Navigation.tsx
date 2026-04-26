import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="text-2xl font-semibold text-neutral-900" onClick={closeMenu}>SL</a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#work" className="font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Work</a>
          <a href="#about" className="font-medium text-neutral-600 hover:text-neutral-900 transition-colors">About</a>
          <a href="#contact" className="px-6 py-2 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors font-medium">
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-neutral-600 hover:text-neutral-900"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-neutral-200 bg-white overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a
                href="#work"
                className="font-medium text-lg text-neutral-600 hover:text-neutral-900 py-2"
                onClick={closeMenu}
              >
                Work
              </a>
              <a
                href="#about"
                className="font-medium text-lg text-neutral-600 hover:text-neutral-900 py-2"
                onClick={closeMenu}
              >
                About
              </a>
              <a
                href="#contact"
                className="font-medium text-lg text-neutral-600 hover:text-neutral-900 py-2"
                onClick={closeMenu}
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
