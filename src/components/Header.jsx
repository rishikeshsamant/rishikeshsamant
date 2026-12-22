import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {NAV_ITEMS, PROFILE} from '../data/profile.js';

export function Header({activeRoute, onNavigate}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (route) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="w-full py-7 px-6 sm:px-10 font-jura">
      <div className="max-w-[960px] mx-auto flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-[20px] font-normal text-black whitespace-nowrap shrink-0 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          {PROFILE.name}
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[18px] whitespace-nowrap shrink-0 text-black transition-opacity duration-150 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  isActive ? 'underline font-medium' : 'font-normal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-black border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden max-w-[960px] mx-auto mt-4 pt-3 border-t border-neutral-200 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-left py-2.5 px-2 text-[17px] text-black hover:bg-neutral-100 rounded transition-colors ${
                  isActive ? 'underline underline-offset-4 font-medium' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
