import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

const navLinkBase =
  'text-sm md:text-base text-slate-100 hover:text-white transition-colors px-2 md:px-3';

export default function Navbar() {
  return (
    <header className="w-full bg-slate-950/95 border-b border-slate-800 sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <NavLink to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Tactisport logo"
            className="h-8 w-auto md:h-9 object-contain"
          />
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/how-it-works" className={navLinkBase}>
            How It Works
          </NavLink>
          <NavLink to="/solutions" className={navLinkBase}>
            Solutions
          </NavLink>
          <NavLink to="/pricing" className={navLinkBase}>
            Pricing
          </NavLink>
          <NavLink to="/insights" className={navLinkBase}>
            Insights
          </NavLink>
        </nav>

        <NavLink
          to="/request-demo"
          className="rounded-full bg-lime-400 px-4 py-2 text-xs md:text-sm font-semibold text-slate-900 shadow-[0_0_25px_rgba(132,255,113,0.65)] hover:bg-lime-300 transition-colors"
        >
          Request Demo
        </NavLink>
      </div>
    </header>
  );
}

