
import React from "react";
import { Link } from "react-router-dom";
import { destinations } from "../data/destinations";

const Destinations = () => {
  return (
    <main className="bg-mainbg text-text">
      {/* Hero */}
      <section className="relative flex min-h-[65vh] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2000&q=85"
          alt="African wilderness and wildlife"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accentsec">
              Explore the world with Mars Tours
            </p>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
              Discover Places.
              <span className="block text-accentsec">
                Experience More.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              From the beautiful beaches of the Kenyan coast to the tropical
              islands of Zanzibar, discover remarkable destinations and
              unforgettable travel experiences.
            </p>

            <a
              href="#explore-destinations"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              Explore Destinations
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
            Find your next destination
          </p>

          <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
            Every Destination Has a Story
          </h2>

          <p className="mt-5 leading-8 text-muted-text">
            Whether you're looking for a relaxing beach escape, exciting
            marine adventures, cultural discoveries or a vibrant city
            experience, we have destinations worth exploring. Choose your
            preferred destination and let us help you plan the journey.
          </p>
        </div>
      </section>

      {/* Destination Cards */}
      <section
        id="explore-destinations"
        className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
              Explore with us
            </p>

            <h2 className="mt-3 text-3xl font-bold text-heading sm:text-4xl">
              Explore Our Destinations
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-muted-text">
            Discover beautiful places, unique attractions and experiences
            waiting to become part of your next adventure.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/destinations/${destination.slug}`}
              className="group overflow-hidden rounded-2xl bg-secbg shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  {destination.country}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-heading">
                  {destination.name}
                </h3>

                <p className="mt-2 text-sm leading-7 text-muted-text">
                  {destination.tagline}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Explore Destination
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-accent px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Your next adventure begins here
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Where Would You Like to Go?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
            Let us help you find the perfect destination and create a travel
            experience worth remembering.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-accentsec px-7 py-3.5 text-sm font-semibold text-heading transition hover:brightness-110"
          >
            Plan Your Trip
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Destinations;
