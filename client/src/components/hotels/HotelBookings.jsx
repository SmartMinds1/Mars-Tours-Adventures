
import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { hotels } from "../../data/hotels.js";

const WHATSAPP_NUMBER = "254700000000"; // Replace with actual Mars Tours number

const formatPrice = (price) => {
  if (!price) return "Price on request";
  return `KSh ${Number(price).toLocaleString("en-KE")}`;
};

// Reusable section heading
const SectionHeading = ({ eyebrow, title, description, center = false }) => (
  <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
      {eyebrow}
    </span>
    <h2 className="mt-4 font-serif text-3xl leading-tight text-heading md:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="mt-5 text-sm leading-7 text-muted-text md:text-base">
        {description}
      </p>
    )}
  </div>
);

// Reusable hotel card
const HotelCard = ({ hotel }) => (
  <article className="group overflow-hidden rounded-xl border border-accent/10 bg-secbg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
    <Link to={`/hotel-bookings/${hotel.slug}`} className="block">
      <div className="relative aspect-[4/3] overflow-hidden bg-cards">
        <img
          src={hotel.image}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {hotel.rating && (
          <span className="absolute right-4 top-4 rounded-md bg-mainbg/95 px-3 py-2 text-xs font-semibold text-heading">
            ★ {hotel.rating}
          </span>
        )}
      </div>
    </Link>

    <div className="p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-accent">
        {hotel.destination}
      </p>

      <Link to={`/hotel-bookings/${hotel.slug}`}>
        <h3 className="mt-2 font-serif text-xl text-heading transition-colors hover:text-accent">
          {hotel.name}
        </h3>
      </Link>

      <p className="mt-2 text-sm text-muted-text">
        {hotel.location}
      </p>

      <p className="mt-4 line-clamp-2 text-sm leading-6 text-muted-text">
        {hotel.description}
      </p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-accent/10 pt-4">
        <div>
          <span className="block text-xs text-muted-text">Starting from</span>
          <span className="mt-1 block text-sm font-semibold text-heading">
            {formatPrice(hotel.startingPrice)}
          </span>
        </div>

        <Link
          to={`/hotel-bookings/${hotel.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accentsec"
        >
          View Details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  </article>
);

// Booking enquiry form
const BookingForm = ({ hotel }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    room: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    rooms: "1",
    requests: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Mars Tours & Adventure,

I would like to make a hotel booking enquiry.

Hotel: ${hotel.name}
Destination: ${hotel.destination}
Room: ${formData.room || "Not specified"}

Full Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}

Check-in: ${formData.checkIn}
Check-out: ${formData.checkOut}
Guests: ${formData.guests}
Rooms: ${formData.rooms}

Special Requests:
${formData.requests || "None"}

Please assist me with availability and a quotation.
    `.trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-accent/10 bg-mainbg p-6 md:p-8"
    >
      <h3 className="font-serif text-2xl text-heading">
        Send a Booking Enquiry
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-text">
        Share your accommodation requirements and our team will help you
        confirm availability and receive a quotation.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+254 7XX XXX XXX"
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Preferred Room
          </label>
          <select
            name="room"
            value={formData.room}
            onChange={handleChange}
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          >
            <option value="">Select a room</option>
            {(hotel.rooms || []).map((room) => (
              <option key={room.id} value={room.name}>
                {room.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Check-in Date *
          </label>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Check-out Date *
          </label>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            min={formData.checkIn || new Date().toISOString().split("T")[0]}
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Number of Guests *
          </label>
          <input
            type="number"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            min="1"
            max="100"
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-heading">
            Number of Rooms *
          </label>
          <input
            type="number"
            name="rooms"
            value={formData.rooms}
            onChange={handleChange}
            min="1"
            max="50"
            required
            className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-heading">
            Special Requests
          </label>
          <textarea
            name="requests"
            value={formData.requests}
            onChange={handleChange}
            rows="4"
            placeholder="Any preferences, requirements or questions?"
            className="w-full resize-none rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none focus:border-accent"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-md bg-accent px-6 py-4 text-sm font-semibold text-white transition hover:bg-accent/90"
      >
        Submit Booking Enquiry <span aria-hidden="true">→</span>
      </button>

      <p className="mt-4 text-center text-xs leading-6 text-muted-text">
        This is an enquiry only. Your booking is subject to hotel availability
        and confirmation.
      </p>
    </form>
  );
};

// Hotel details view
const HotelDetails = ({ hotel }) => (
  <>
    <section className="bg-accent py-16 text-white md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Link
          to="/hotel-bookings"
          className="text-sm text-white/70 transition hover:text-white"
        >
          ← Back to Hotels
        </Link>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-accentsec">
          {hotel.destination}
        </p>

        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          {hotel.name}
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
          {hotel.introduction || hotel.description}
        </p>

        <p className="mt-5 text-sm text-white/75">
          {hotel.location}
          {hotel.rating ? `  ·  ★ ${hotel.rating}` : ""}
        </p>
      </div>
    </section>

    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl bg-cards md:row-span-2">
            <img
              src={hotel.image}
              alt={hotel.name}
              className="h-full min-h-72 w-full object-cover"
            />
          </div>

          {(hotel.gallery || []).slice(0, 2).map((image, index) => (
            <div key={index} className="overflow-hidden rounded-xl bg-cards">
              <img
                src={image}
                alt={`${hotel.name} view ${index + 1}`}
                loading="lazy"
                className="h-56 w-full object-cover md:h-full md:min-h-56"
              />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="pb-16 md:pb-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] md:px-10">
        <div>
          <SectionHeading
            eyebrow="Discover the Hotel"
            title="Experience Comfort and Hospitality."
            description={hotel.overview || hotel.description}
          />

          {hotel.facilities?.length > 0 && (
            <div className="mt-10">
              <h3 className="font-serif text-2xl text-heading">
                Facilities & Amenities
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {hotel.facilities.map((facility) => (
                  <div
                    key={facility}
                    className="rounded-lg border border-accent/10 bg-secbg px-4 py-4 text-sm text-text"
                  >
                    {facility}
                  </div>
                ))}
              </div>
            </div>
          )}

          {hotel.address && (
            <div className="mt-10">
              <h3 className="font-serif text-2xl text-heading">
                Where You'll Stay
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-text">
                {hotel.address}
              </p>
              {hotel.mapUrl && (
                <a
                  href={hotel.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-accent hover:text-accentsec"
                >
                  View Location <span className="ml-2">↗</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-accent/10 bg-secbg p-6 md:p-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Accommodation
          </span>
          <h3 className="mt-3 font-serif text-2xl text-heading">
            Find Your Ideal Room.
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted-text">
            Explore the available room options and enquire about the
            accommodation that best suits your stay.
          </p>

          <div className="mt-7 space-y-6">
            {(hotel.rooms || []).map((room) => (
              <div
                key={room.id}
                className="border-t border-accent/10 pt-5"
              >
                {room.image && (
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="mb-4 h-40 w-full rounded-lg object-cover"
                  />
                )}

                <h4 className="font-semibold text-heading">{room.name}</h4>
                <p className="mt-2 text-sm leading-6 text-muted-text">
                  {room.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-muted-text">
                    Up to {room.occupancy} guests
                  </span>
                  <span className="text-sm font-semibold text-accent">
                    {formatPrice(room.price)}
                  </span>
                </div>

                {room.facilities?.length > 0 && (
                  <p className="mt-3 text-xs leading-6 text-muted-text">
                    {room.facilities.join(" · ")}
                  </p>
                )}
              </div>
            ))}
          </div>

          <a
            href="#hotel-enquiry"
            className="mt-7 inline-flex w-full justify-center rounded-md bg-accent px-6 py-4 text-sm font-semibold text-white transition hover:bg-accent/90"
          >
            Enquire About This Hotel
          </a>
        </div>
      </div>
    </section>

    <section id="hotel-enquiry" className="scroll-mt-24 bg-secbg py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 md:px-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Make Your Stay a Reality
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-heading md:text-4xl">
            Tell Us About Your Accommodation Needs.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted-text">
            Found a hotel you'd love to stay in? Share your preferred dates
            and accommodation requirements. Our team will help you confirm
            availability and receive a quotation.
          </p>
        </div>

        <BookingForm hotel={hotel} />
      </div>
    </section>
  </>
);

// Main reusable hotel booking component
const HotelBookings = () => {
  const { slug } = useParams();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const hotel = hotels.find((item) => item.slug === slug);

  const destinations = useMemo(
    () => [...new Set(hotels.map((item) => item.destination))],
    []
  );

  const filteredHotels = useMemo(() => {
    return hotels.filter((item) => {
      return !destination || item.destination === destination;
    });
  }, [destination]);

  // If a hotel slug is present, show its details
  if (slug) {
    if (!hotel) {
      return (
        <main className="flex min-h-[60vh] items-center justify-center bg-mainbg px-5">
          <div className="text-center">
            <h1 className="font-serif text-3xl text-heading">
              Hotel Not Found
            </h1>
            <p className="mt-3 text-sm text-muted-text">
              We couldn't find the accommodation you're looking for.
            </p>
            <Link
              to="/hotel-bookings"
              className="mt-6 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white"
            >
              Explore Hotels
            </Link>
          </div>
        </main>
      );
    }

    return (
      <main className="bg-mainbg">
        <HotelDetails hotel={hotel} />
      </main>
    );
  }

  return (
    <main className="bg-mainbg">
      {/* LANDING */}
      <section className="relative overflow-hidden bg-accent py-24 text-white md:py-32">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl px-5 text-center md:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accentsec">
            Mars Tours Accommodation
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Find Your Perfect Stay.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
            The right accommodation makes every journey even more memorable.
            Explore our selection of beach resorts, safari lodges and city
            hotels to find a stay that suits your travel plans.
          </p>

          <a
            href="#hotel-listings"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-accentsec px-7 py-4 text-sm font-semibold text-heading transition hover:bg-white"
          >
            Explore Hotels <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* SEARCH */}
      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-5 md:px-10">
        <div className="grid gap-4 rounded-xl border border-accent/10 bg-secbg p-5 shadow-lg md:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Destination
            </label>
            <select
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="w-full rounded-md border border-accent/15 bg-mainbg px-3 py-3 text-sm text-heading outline-none focus:border-accent"
            >
              <option value="">All destinations</option>
              {destinations.map((place) => (
                <option key={place} value={place}>
                  {place}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Check-in
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(event) => setCheckIn(event.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full rounded-md border border-accent/15 bg-mainbg px-3 py-3 text-sm text-heading outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Check-out
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(event) => setCheckOut(event.target.value)}
              min={checkIn || new Date().toISOString().split("T")[0]}
              className="w-full rounded-md border border-accent/15 bg-mainbg px-3 py-3 text-sm text-heading outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Guests
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              className="w-full rounded-md border border-accent/15 bg-mainbg px-3 py-3 text-sm text-heading outline-none focus:border-accent"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              document.getElementById("hotel-listings")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
          >
            Find Accommodation
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-muted-text">
          Dates and guest details help us understand your requirements. Final
          availability is confirmed by our team.
        </p>
      </section>

      {/* HOTEL LISTINGS */}
      <section id="hotel-listings" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Accommodation"
              title="Explore Our Accommodation Options."
              description="From relaxing beach resorts to elegant city hotels and nature-inspired retreats, discover places worth staying in."
            />

            <p className="text-sm text-muted-text">
              {filteredHotels.length} {filteredHotels.length === 1 ? "hotel" : "hotels"} found
            </p>
          </div>

          {filteredHotels.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredHotels.map((item) => (
                <HotelCard key={item.id} hotel={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-accent/10 bg-secbg px-6 py-16 text-center">
              <h3 className="font-serif text-2xl text-heading">
                No Hotels Found
              </h3>
              <p className="mt-3 text-sm text-muted-text">
                Try selecting another destination.
              </p>
              <button
                type="button"
                onClick={() => setDestination("")}
                className="mt-6 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white"
              >
                View All Hotels
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-accent px-5 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accentsec">
            Plan Your Stay
          </span>
          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
            Your Perfect Stay Is Waiting.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
            Let us help you find accommodation that complements your journey.
            Speak to our team and start planning your stay.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-accentsec px-8 py-4 text-sm font-semibold text-heading transition hover:bg-white"
          >
            Talk to Our Team <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
};

export default HotelBookings;
