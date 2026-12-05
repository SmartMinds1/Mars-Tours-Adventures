import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const MenuIcon = ({ open }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
  >
    {open ? (
      <path d="m18 6-12 12M6 6l12 12" />
    ) : (
      <path d="M4 7h16M4 12h16M4 17h16" />
    )}
  </svg>
);

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Safaris", to: "/safaris" },
    { label: "Experiences", to: "/experiences" },
    { label: "Destinations", to: "/destinations" },
    { label: "Contact", to: "/contact" },
  ];

  const navLinkClass = ({ isActive }) =>
    `text-xs font-medium transition-colors duration-300 ${
      isActive
        ? "text-accentsec"
        : "text-text hover:text-accentsec"
    }`;

  return (
    <div className="bg-secbg">
      <header className="relative z-50 border-b border-heading/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">

          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-3">
            <div
              className="h-14 w-14 bg-[url('/mars-tours-logo.png')] bg-contain bg-center bg-no-repeat"
            />
            <div>
              <p className="text-sm font-semibold tracking-[0.12em] text-heading">
                Mars Tours
              </p>
              <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-muted-text">
                & Safaris
              </p>
            </div>
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* BOOKINGS CTA */}
          <NavLink
            to="/hotel-bookings"
            className="hidden items-center gap-2 bg-accent px-6 py-3 text-xs font-semibold text-mainbg transition duration-300 hover:bg-accentsec hover:text-heading lg:inline-flex"
          >
            Bookings
            <span aria-hidden="true">↗</span>
          </NavLink>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center border border-heading/20 text-heading transition hover:border-accentsec hover:text-accentsec lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <nav className="absolute left-0 top-full w-full border-b border-heading/10 bg-secbg px-6 py-6 shadow-xl lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-5">
              {navigation.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}

              <NavLink
                to="/hotel-bookings"
                onClick={() => setMenuOpen(false)}
                className="mt-2 bg-accent px-5 py-3 text-center text-sm font-semibold text-mainbg transition hover:bg-accentsec hover:text-heading"
              >
                Bookings
              </NavLink>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};

export default NavBar;
