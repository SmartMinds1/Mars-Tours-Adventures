
import React from "react";
import { Link } from "react-router-dom";
import BookBtn from "../components/hotels/BookBtn";

const WHATSAPP_LINK = "https://wa.me/254700000000";

// TODO: Replace with the company's actual Google Business Profile reviews URL.
const GOOGLE_REVIEWS_LINK = "https://www.google.com/search?q=Mars+Tours+and+Adventure+reviews";

// Free Unsplash photography. Replace with licensed company photography when available.
const destinations = [
  {
    name: "Diani Beach",
    location: "Kenya",
    description: "White sands, turquoise waters and unforgettable coastal escapes.",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
    path: "/destinations/diani",
    number: "01",
  },
  {
    name: "Zanzibar",
    location: "Tanzania",
    description: "Tropical beaches, island culture and beautiful ocean adventures.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",
    path: "/destinations/zanzibar",
    number: "02",
  },
  {
    name: "Watamu",
    location: "Kenya",
    description: "Discover marine wonders and the beauty of the Kenyan coast.",
    image:
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1000&q=85",
    path: "/destinations/watamu",
    number: "03",
  },
  {
    name: "Nairobi",
    location: "Kenya",
    description: "Where vibrant city life meets extraordinary wildlife experiences.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85",
    path: "/destinations/nairobi",
    number: "04",
  },
];

const fleet = [
  {
    name: "4x4 Safari Land Cruiser",
    capacity: "Up to 7 passengers",
    description: "An excellent companion for unforgettable wildlife adventures.",
    image:
      "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1000&q=85",
    number: "01",
  },
  {
    name: "Safari Tour Van",
    capacity: "Up to 8 passengers",
    description: "Comfortable transport for group safaris and sightseeing.",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
    number: "02",
  },
  {
    name: "Executive Tour Bus",
    capacity: "Up to 25 passengers",
    description: "Spacious travel for larger groups and excursions.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=85",
    number: "03",
  },
];

const safaris = [
  {
    name: "The Great Maasai Mara Safari",
    description: "Discover iconic wildlife across endless African plains.",
    duration: "3 Days / 2 Nights",
    departures: "3 times weekly",
    price: "KSh 45,000",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
    path: "/safaris/maasai-mara",
    number: "01",
  },
  {
    name: "Amboseli Wildlife Escape",
    description: "Experience majestic elephants beneath Kilimanjaro.",
    duration: "3 Days / 2 Nights",
    departures: "2 times weekly",
    price: "KSh 38,000",
    image:
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1000&q=85",
    path: "/safaris/amboseli",
    number: "02",
  },
  {
    name: "Tsavo Adventure Safari",
    description: "Explore vast wilderness and the famous red elephants.",
    duration: "4 Days / 3 Nights",
    departures: "2 times weekly",
    price: "KSh 55,000",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
    path: "/safaris/tsavo",
    number: "03",
  },
];

const SectionHeading = ({ eyebrow, title, description, light = false }) => (
  <div className="max-w-2xl">
    <span
      className={`mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] ${
        light ? "text-accentsec" : "text-highlight"
      }`}
    >
      <span className="h-px w-8 bg-current" />
      {eyebrow}
    </span>

    <h2
      className={`text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
        light ? "text-white" : "text-heading"
      }`}
    >
      {title}
    </h2>

    {description && (
      <p
        className={`mt-5 max-w-xl text-sm leading-7 sm:text-base ${
          light ? "text-white/70" : "text-muted-text"
        }`}
      >
        {description}
      </p>
    )}
  </div>
);

const ArrowIcon = ({ className = "" }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const Home = () => {
  return (
    <main className="overflow-hidden bg-mainbg">

      {/* =====================================================
          HERO / LANDING SECTION
      ====================================================== */}

      <section className="relative flex min-h-[680px] items-center bg-heading sm:min-h-[750px] lg:min-h-[820px]">

        <img
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2200&q=90"
          alt="African wildlife in its natural habitat"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F20]/95 via-[#071F20]/65 to-[#071F20]/10" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-28 sm:px-8 lg:px-12">
          <div className="max-w-3xl">

            <span className="mb-7 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accentsec">
              <span className="h-px w-10 bg-accentsec" />
              Explore Africa With Us
            </span>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-8xl">
              Discover Africa.
              <span className="mt-2 block font-light italic text-accentsec">
                Experience the Extraordinary.
              </span>

            </h1>





               {/* bookings btn reusable */}
               <BookBtn/>



            <p className="mt-8 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              From breathtaking wildlife encounters to relaxing coastal
              escapes, discover unforgettable African adventures with
              Mars Tours & Adventure. Your next journey begins here.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/safaris"
                className="inline-flex items-center justify-center gap-4 bg-accentsec px-8 py-4 text-sm font-bold text-heading transition duration-300 hover:bg-white"
              >
                Explore Our Safaris
                <ArrowIcon />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-4 border border-white/60 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:border-accentsec hover:bg-accentsec hover:text-heading"
              >
                Request a Quote
                <ArrowIcon />
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/20 pt-7">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">
                  Discover
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Extraordinary Destinations
                </p>
              </div>

              <div className="hidden h-9 w-px bg-white/20 sm:block" />

              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">
                  Experience
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Unforgettable Adventures
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/70 lg:flex">
          <span className="h-px w-12 bg-accentsec" />
          Your Adventure Begins Here
        </div>
      </section>


      {/* =====================================================
          SECTION 01 — DESTINATIONS
      ====================================================== */}

      <section className="bg-mainbg py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Places Worth Discovering"
              title="Africa Has So Much to Offer."
              description="Discover extraordinary destinations, from pristine tropical beaches to vibrant cities and breathtaking natural landscapes. Let us take you somewhere unforgettable."
            />

            <Link
              to="/destinations"
              className="group inline-flex w-fit items-center gap-3 border-b border-accent pb-2 text-sm font-semibold text-accent transition hover:border-accentsec hover:text-accentsec"
            >
              Explore All Destinations
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {destinations.map((destination) => (
              <Link
                to={destination.path}
                key={destination.name}
                className="group relative block h-[390px] overflow-hidden bg-cards sm:h-[430px]"
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071F20]/95 via-[#071F20]/15 to-transparent" />

                <span className="absolute left-5 top-5 text-sm font-medium text-white/80">
                  {destination.number}
                </span>

                <div className="absolute bottom-0 left-0 w-full p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accentsec">
                    {destination.location}
                  </span>

                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    {destination.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/75">
                    {destination.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4 text-sm font-semibold text-white">
                    Explore Destination
                    <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>


      {/* =====================================================
          SECTION 02 — OUR FLEET
      ====================================================== */}

      <section className="bg-secbg py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <SectionHeading
              eyebrow="Travel in Comfort"
              title="The Journey Is Part of the Adventure."
              description="Whether you're exploring the wilderness, travelling between destinations or enjoying a group excursion, our fleet is selected to make every journey comfortable, convenient and memorable."
            />

            <div className="flex justify-start lg:justify-end">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 text-sm font-bold text-accent transition hover:text-accentsec"
              >
                Plan Your Journey
                <ArrowIcon className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {fleet.map((vehicle) => (
              <article key={vehicle.name} className="group">

                <div className="relative h-[270px] overflow-hidden bg-cards sm:h-[310px]">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 bg-mainbg/95 px-4 py-2 text-xs font-bold tracking-widest text-accent">
                    {vehicle.number}
                  </span>

                  <span className="absolute bottom-5 right-5 bg-accent px-4 py-2 text-xs font-semibold text-white">
                    {vehicle.capacity}
                  </span>
                </div>

                <div className="border-b border-cards py-6">
                  <h3 className="text-xl font-semibold text-heading">
                    {vehicle.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-text">
                    {vehicle.description}
                  </p>
                </div>

              </article>
            ))}

          </div>

          <div className="mt-16 grid gap-8 border-t border-cards pt-10 sm:grid-cols-3">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-highlight">
                01 / Comfort
              </span>
              <h3 className="mt-3 text-lg font-semibold text-heading">
                Travel in Comfort
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-text">
                Enjoy comfortable journeys designed to make every
                adventure more enjoyable.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-highlight">
                02 / Safety
              </span>
              <h3 className="mt-3 text-lg font-semibold text-heading">
                Safety Comes First
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-text">
                We prioritize reliable transportation and thoughtful
                travel arrangements.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-highlight">
                03 / Flexibility
              </span>
              <h3 className="mt-3 text-lg font-semibold text-heading">
                Made for Every Adventure
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-text">
                From intimate wildlife excursions to larger group
                journeys, there's a suitable way to travel.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          SECTION 03 — SCHEDULED SAFARIS
      ====================================================== */}

      <section className="bg-mainbg py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Travel More. Experience More."
              title="Your Next African Adventure Awaits."
              description="Join our carefully planned safari experiences and discover some of Africa's most remarkable destinations. Choose your adventure, secure your place and let us take care of the journey."
            />
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {safaris.map((safari) => (
              <Link
                to={safari.path}
                key={safari.name}
                className="group overflow-hidden border border-cards bg-secbg transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="relative h-[260px] overflow-hidden">
                  <img
                    src={safari.image}
                    alt={safari.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071F20]/55 to-transparent" />

                  <span className="absolute left-5 top-5 bg-mainbg px-4 py-2 text-xs font-bold tracking-widest text-accent">
                    SAFARI {safari.number}
                  </span>

                  <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-widest text-white">
                    Scheduled Departure
                  </span>
                </div>

                <div className="p-6">

                  <h3 className="text-xl font-semibold leading-snug text-heading transition group-hover:text-accent">
                    {safari.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted-text">
                    {safari.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4 border-y border-cards py-5">

                    <div>
                      <p className="text-xs text-muted-text">
                        Duration
                      </p>
                      <p className="mt-1 text-sm font-semibold text-heading">
                        {safari.duration}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-muted-text">Departures</p>
                      <p className="mt-1 text-sm font-semibold text-heading">
                        {safari.departures}
                      </p>
                    </div>

                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3">

                    <div>
                      <p className="text-xs text-muted-text">
                        Starting from
                      </p>
                      <p className="mt-1 text-xl font-bold text-accent">
                        {safari.price}
                      </p>
                      <p className="mt-1 text-xs text-muted-text">
                        Per person
                      </p>
                    </div>

                    <span className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-mainbg text-accent transition duration-300 group-hover:bg-accent group-hover:text-white">
                      <ArrowIcon />
                    </span>

                  </div>

                </div>

              </Link>
            ))}

          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/safaris"
              className="group inline-flex items-center gap-4 bg-accent px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-heading"
            >
              Explore More Scheduled Safaris
              <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

        </div>
      </section>


      {/* =====================================================
          SECTION 04 — OFFERS, CONTACTS & GOOGLE REVIEWS
      ====================================================== */}

      <section className="bg-accent py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

            {/* PROMOTIONS AND CONTACTS */}

            <div>

              <SectionHeading
                eyebrow="Make Your Next Journey Special"
                title="Your Dream Adventure Is Closer Than You Think."
                description="Planning a family holiday, a romantic getaway or your next wildlife adventure? Let us help you create an experience worth remembering."
                light
              />

              <div className="mt-9 border-l-2 border-accentsec bg-white/5 p-6 sm:p-8">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-accentsec">
                  Special Travel Offers
                </span>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Something Extraordinary Awaits.
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  Discover exciting travel opportunities and special
                  package offers designed to make your next adventure
                  even more rewarding.
                </p>

              </div>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-accentsec px-7 py-4 text-sm font-bold text-heading transition hover:bg-white"
                >
                  Request Your Free Quote
                  <ArrowIcon />
                </Link>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-3 border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:border-accentsec hover:text-accentsec"
                >
                  Talk to Our Team
                </a>

              </div>

              {/* TODO: Replace sample contacts with actual company contacts. */}

              <div className="mt-12 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-2">

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                    Call Us
                  </p>
                  <a
                    href="tel:+254700000000"
                    className="mt-2 block text-base font-semibold text-white transition hover:text-accentsec"
                  >
                    +254 700 000 000
                  </a>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                    Email Us
                  </p>
                  <a
                    href="mailto:info@marstours.com"
                    className="mt-2 block break-all text-base font-semibold text-white transition hover:text-accentsec"
                  >
                    info@marstours.com
                  </a>
                </div>

              </div>

            </div>


            {/* GOOGLE REVIEWS / TRUST */}

            <div className="flex items-center">

              <div className="relative w-full border border-white/20 bg-[#103B38] p-7 sm:p-10 lg:p-12">

                <span className="text-xs font-bold uppercase tracking-[0.22em] text-accentsec">
                  Travel With Confidence
                </span>

                <div className="mt-7 flex items-center gap-2 text-accentsec">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.31l-5.8 3.06 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z" />
                    </svg>
                  ))}
                </div>

                <h3 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Experiences Worth Sharing. Memories Worth Keeping.
                </h3>

                <p className="mt-5 text-sm leading-8 text-white/70">
                  Choosing the right travel partner matters. Discover
                  what travellers are saying about their experiences
                  with Mars Tours & Adventure through our Google reviews.
                </p>

                <a
                  href={GOOGLE_REVIEWS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-9 inline-flex w-full items-center justify-between gap-4 border border-white/30 px-6 py-5 text-sm font-semibold text-white transition duration-300 hover:border-accentsec hover:bg-white/5 sm:w-auto"
                >
                  Explore Our Google Reviews
                  <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                </a>

                <div className="mt-10 border-t border-white/15 pt-6">
                  <p className="text-xs leading-6 text-white/50">
                    Real experiences. Genuine feedback. Discover
                    independent customer reviews on Google.
                  </p>
                </div>

                <span className="pointer-events-none absolute -right-2 -top-5 select-none text-8xl font-serif text-white/[0.04]">
                  "
                </span>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          END OF HOME PAGE
          Header and Footer are handled by the main Layout.
      ====================================================== */}

    </main>
  );
};

export default Home;
