import React, { useState } from 'react';
import { Menu, X, Coffee } from '../icons';
import { NAV_LINKS } from '../data';

interface NavbarProps {
  currentSection: string;
  onNavigate: (section: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-stone-50/95 backdrop-blur-sm border-b border-stone-900/10 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('hero')}>
            <Coffee className="h-8 w-8 mr-3 text-stone-900" />
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-widest font-bold uppercase">WesCafe</span>
              <span className="text-xs tracking-[0.3em] text-stone-500">Coffee & Blog</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium tracking-wider transition-colors duration-300 ${
                    currentSection === link.id
                      ? 'text-stone-900 bg-stone-900/10 border border-stone-900/20'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-900/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-200 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-stone-50 border-b border-stone-900/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`block w-full text-left px-3 py-4 rounded-md text-base font-medium border-l-4 ${
                  currentSection === link.id
                    ? 'border-stone-900 bg-stone-200 text-stone-900'
                    : 'border-transparent text-stone-600 hover:bg-red-600 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;