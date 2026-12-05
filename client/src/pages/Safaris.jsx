
import React from "react";
import { Link } from "react-router-dom";

const safaris = [
  {
    id: 1,
    slug: "maasai-mara",
    title: "Maasai Mara Safari",
    description: "Discover Africa's iconic wildlife plains.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
    departures: "3 times weekly",
    duration: "3 Days / 2 Nights",
    price: "45,000",
    location: "Maasai Mara, Kenya",
  },
  {
    id: 2,
    slug: "amboseli",
    title: "Amboseli Adventure",
    description: "Explore elephant country beneath Kilimanjaro.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85",
    departures: "2 times weekly",
    duration: "3 Days / 2 Nights",
    price: "38,000",
    location: "Amboseli, Kenya",
  },
  {
    id: 3,
    slug: "tsavo",
    title: "Tsavo Wilderness Escape",
    description: "Experience vast wilderness and remarkable wildlife.",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
    departures: "2 times weekly",
    duration: "4 Days / 3 Nights",
    price: "55,000",
    location: "Tsavo, Kenya",
  },
];

const ArrowIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const SafariCard = ({ safari }) => (
  <Link
    to={`/scheduled-safaris/${safari.slug}`}
    className="group block bg-secbg overflow-hidden"
  >
    {/* Image */}
    <div className="relative h-[260px] sm:h-[300px] overflow-hidden">
      <img
        src={safari.image}
        alt={safari.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#071F20]/65 via-transparent to-transparent" />

      <span className="absolute top-5 left-5 bg-mainbg/95 text-accent text-[10px] font-bold uppercase tracking-widest px-4 py-2">
        Scheduled Safari
      </span>

      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
        <span className="text-white text-xs tracking-wider">
          {safari.location}
        </span>

        <span className="w-10 h-10 rounded-full bg-accentsec text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
          <ArrowIcon />
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 md:p-7">
      <h3 className="font-serif text-heading text-2xl mb-2 group-hover:text-accent transition-colors">
        {safari.title}
      </h3>

      <p className="text-muted-text text-sm leading-6 mb-6">
        {safari.description}
      </p>

      <div className="grid grid-cols-2 gap-y-5 border-y border-cards py-5 mb-5">
        <div>
          <p className="text-muted-text text-[10px] uppercase tracking-widest mb-2">
            Departures
          </p>
          <p className="text-heading text-sm font-medium">
            {safari.departures}
          </p>
        </div>

        <div>
          <p className="text-muted-text text-[10px] uppercase tracking-widest mb-2">
            Duration
          </p>
          <p className="text-heading text-sm font-medium">
            {safari.duration}
          </p>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-muted-text text-[10px] uppercase tracking-widest mb-1">
            Starting from
          </p>
          <p className="text-heading font-serif text-2xl">
              KSh {Number(safari.price).toLocaleString("en-KE")}
            <span className="font-sans text-xs text-muted-text">
              {" "} / person
            </span>
          </p>
        </div>

        <span className="text-accent text-xs font-semibold flex items-center gap-2">
          View Safari
          <ArrowIcon />
        </span>
      </div>
    </div>
  </Link>
);

const Safaris = () => {
  return (
    <main className="bg-mainbg text-text overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[480px] md:min-h-[570px] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85"
          alt="African wildlife safari landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#071F20]/60" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-24">
          <div className="max-w-3xl">
            <p className="text-accentsec uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold mb-5">
              Scheduled Safaris
            </p>

            <h1 className="font-serif text-heading text-4xl sm:text-5xl md:text-7xl leading-[1.1] mb-7">
              The Wild Is Calling.{" "}
              <span className="text-accentsec italic">
                Your Adventure Awaits.
              </span>
            </h1>

            <p className="text-white/85 text-base md:text-lg leading-8 max-w-2xl mb-9">
              Experience the beauty of Africa through carefully planned
              safari journeys. Discover breathtaking landscapes, encounter
              incredible wildlife and share unforgettable moments along
              the way.
            </p>

            <a
              href="#available-safaris"
              className="inline-flex items-center gap-3 bg-accentsec text-white px-7 py-4 text-sm font-semibold hover:bg-accent transition duration-300"
            >
              Explore Our Safaris
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 md:pt-28 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-7">
          <div className="max-w-2xl">
            <p className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-4">
              Find Your Next Adventure
            </p>

            <h2 className="font-serif text-heading text-3xl sm:text-4xl md:text-5xl leading-tight">
              Explore Our Scheduled Safaris
            </h2>
          </div>

          <p className="text-muted-text leading-7 text-sm md:text-base max-w-md">
            From the legendary plains of the Maasai Mara to the spectacular
            landscapes of Amboseli, discover safari experiences designed
            to bring you closer to Africa's natural beauty.
          </p>
        </div>
      </section>

      {/* SAFARI CARDS */}
      <section
        id="available-safaris"
        className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 md:pb-28"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {safaris.map((safari) => (
            <SafariCard key={safari.id} safari={safari} />
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-accent py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-accentsec uppercase tracking-[0.2em] text-xs font-bold mb-4">
              Your Next Adventure Starts Here
            </p>

            <h2 className="font-serif text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
              Ready to Experience the Wild?
            </h2>

            <p className="text-white/75 text-sm md:text-base leading-7">
              Let us help you find the perfect safari and create memories
              worth travelling for.
            </p>
          </div>

          {/* TODO: Replace with the company's actual WhatsApp number */}
          <a
            href="https://wa.me/254700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-accentsec text-white px-7 py-4 text-sm font-semibold hover:bg-white hover:text-accent transition duration-300 shrink-0"
          >
            Plan Your Safari
            <ArrowIcon />
          </a>
        </div>
      </section>

    </main>
  );
};

export default Safaris;
