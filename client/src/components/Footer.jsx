import React from "react";
import { NavLink } from "react-router-dom";
import WhatsapChat from "./WhatsapChat";

const Footer = () => {
  const navigation = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Scheduled Safaris", to: "/safaris" },
    { label: "Experiences", to: "/experiences" },
    { label: "Destinations", to: "/destinations" },
    { label: "Contact Us", to: "/contact" },
  ];

  return (
    <>
      <footer className="border-t border-heading/10 bg-secbg px-5 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div className="lg:col-span-2">
            <NavLink to="/" className="inline-flex items-center gap-3">
              <div className="h-16 w-16 bg-[url('/mars-tours-logo.png')] bg-contain bg-center bg-no-repeat" />

              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-heading">
                  MARS TOURS
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-muted-text">
                  & Adventure
                </p>
              </div>
            </NavLink>

            <p className="mt-6 max-w-md text-sm leading-7 text-text">
              Discover unforgettable destinations and experiences with
              Mars Tours & Adventure. From exciting wildlife safaris to
              relaxing coastal escapes, we help you create journeys worth
              remembering.
            </p>

            <p className="mt-5 text-xs font-medium tracking-wide text-accentsec">
              Discover. Explore. Experience.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-heading">
              Explore
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {navigation.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `w-fit text-sm transition-colors duration-200 ${
                      isActive
                        ? "text-accentsec"
                        : "text-text hover:text-accentsec"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <NavLink
                to="/hotel-bookings"
                className="w-fit text-sm text-text transition-colors duration-200 hover:text-accentsec"
              >
                Hotel Bookings
              </NavLink>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-heading">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-6 text-text">
              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accentsec">
                  Call Us
                </p>

                {/* Replace with confirmed Mars Tours contact numbers */}
                <p className="text-muted-text">
                  Contact details coming soon
                </p>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accentsec">
                  Email
                </p>
                <p className="text-muted-text">
                  Contact details coming soon
                </p>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accentsec">
                  Location
                </p>
                <p className="text-muted-text">
                  Kenya
                </p>
              </div>

              <NavLink
                to="/contact"
                className="inline-flex items-center gap-2 font-medium text-accent transition-colors hover:text-accentsec"
              >
                Get in touch
                <span aria-hidden="true">↗</span>
              </NavLink>
            </div>
          </div>
        </div>

        {/* BOOKING CTA */}
        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-5 border-y border-heading/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-heading">
              Ready for your next adventure?
            </h3>
            <p className="mt-1 text-sm text-muted-text">
              Let us help you plan a journey worth remembering.
            </p>
          </div>

          <NavLink
            to="/hotel-bookings"
            className="inline-flex w-fit items-center gap-3 bg-accent px-6 py-3 text-xs font-semibold text-mainbg transition hover:bg-accentsec hover:text-heading"
          >
            Explore Bookings
            <span aria-hidden="true">↗</span>
          </NavLink>
        </div>

        {/* BOTTOM BAR */}
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-4 text-xs text-muted-text sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Mars Tours & Adventure.
            All rights reserved.
          </p>

          <NavLink
            to="/"
            className="w-fit transition-colors hover:text-accentsec"
          >
            Explore the world with us.
          </NavLink>
        </div>
      </footer>

      <WhatsapChat />
    </>
  );
};

export default Footer;