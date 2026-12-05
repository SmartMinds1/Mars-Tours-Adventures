
import React from "react";
import { Link, useParams } from "react-router-dom";
import { destinations } from "../../data/destinations";

const WHATSAPP_NUMBER = "254700000000";

const DestinationDetails = () => {
  const { slug } = useParams();

  const destination = destinations.find(
    (item) => item.slug === slug
  );

  if (!destination) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-mainbg px-5">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-heading">
            Destination Not Found
          </h1>

          <p className="mt-3 text-muted-text">
            Sorry, we couldn't find the destination you're looking for.
          </p>

          <Link
            to="/destinations"
            className="mt-7 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            Explore Destinations
          </Link>
        </div>
      </main>
    );
  }

  const bookingLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <main className="bg-mainbg text-text">
      {/* Hero */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-12">
          <Link
            to="/destinations"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
          >
            <span aria-hidden="true">←</span>
            All Destinations
          </Link>

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accentsec">
            {destination.country}
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl lg:text-7xl">
            {destination.name}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
            {destination.introduction}
          </p>
        </div>
      </section>

      {/* Discover Destination */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
              Discover the destination
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-heading sm:text-4xl">
              {destination.discoverTitle}
            </h2>

            <p className="mt-6 leading-8 text-muted-text">
              {destination.discoverDescription}
            </p>
          </div>

          <div className="rounded-2xl bg-cards p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-highlight">
              What makes it special
            </p>

            <ul className="mt-6 space-y-4">
              {destination.reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs text-white">
                    ✓
                  </span>

                  <span className="leading-7 text-text">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Attractions & Experiences */}
      <section className="bg-secbg py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
              Explore and experience
            </p>

            <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
              {destination.attractionsTitle}
            </h2>

            <p className="mt-5 leading-8 text-muted-text">
              {destination.attractionsIntroduction}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destination.attractions.map((attraction, index) => (
              <article
                key={index}
                className="rounded-2xl border border-cards bg-mainbg p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-semibold text-accentsec">
                  0{index + 1}
                </span>

                <h3 className="mt-4 text-xl font-bold text-heading">
                  {attraction.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-text">
                  {attraction.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Available Packages */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
            Choose your experience
          </p>

          <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
            {destination.packagesTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted-text">
            {destination.packagesIntroduction}
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {destination.packages.map((pkg, index) => (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-secbg shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />

                <span className="absolute left-5 top-5 rounded-full bg-mainbg/90 px-4 py-2 text-xs font-semibold text-heading">
                  {pkg.duration}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-highlight">
                  Package 0{index + 1}
                </span>

                <h3 className="mt-3 text-xl font-bold text-heading">
                  {pkg.name}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted-text">
                  {pkg.description}
                </p>

                <a
                  href={bookingLink(
                    `Hello Mars Tours, I would like to enquire about the ${pkg.name} package in ${destination.name}. Please share more details.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90"
                >
                  Book Destination
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-cards px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
            Let's plan your journey
          </p>

          <h2 className="mt-4 text-3xl font-bold text-heading sm:text-5xl">
            {destination.bookingTitle}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted-text">
            {destination.bookingDescription}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={bookingLink(
                `Hello Mars Tours, I would like to plan a trip to ${destination.name}. Please assist me with the available options.`
              )}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              Book Your Experience
            </a>

            <a
              href={bookingLink(
                `Hello Mars Tours, I would like assistance with booking accommodation in ${destination.name}. Please share the available hotel options.`
              )}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent px-8 py-4 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white"
            >
              Book Accommodation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default DestinationDetails;
