
import React from "react";
import { Link, useParams } from "react-router-dom";
import { safaris } from "../../data/safaris";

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

const CheckIcon = () => (
  <svg
    className="w-4 h-4 text-accentsec shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m5 12 4 4L19 6" />
  </svg>
);

const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-muted-text text-[10px] uppercase tracking-widest mb-2">
      {label}
    </p>
    <p className="text-heading text-sm font-medium">{value}</p>
  </div>
);

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="max-w-2xl mb-10">
    <p className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-4">
      {eyebrow}
    </p>
    <h2 className="font-serif text-heading text-3xl sm:text-4xl leading-tight mb-4">
      {title}
    </h2>
    {description && (
      <p className="text-muted-text text-sm sm:text-base leading-7">
        {description}
      </p>
    )}
  </div>
);

const TourDetails = () => {
  const { slug } = useParams();

  const safari = safaris.find((item) => item.slug === slug);

  if (!safari) {
    return (
      <main className="min-h-[60vh] bg-mainbg flex items-center justify-center px-5">
        <div className="text-center max-w-md">
          <p className="text-accent uppercase tracking-widest text-xs font-bold mb-4">
            Safari Not Found
          </p>
          <h1 className="font-serif text-heading text-3xl mb-4">
            This adventure is unavailable.
          </h1>
          <p className="text-muted-text text-sm leading-7 mb-7">
            The safari you are looking for may have been moved or is no
            longer available.
          </p>
          <Link
            to="/scheduled-safaris"
            className="inline-flex items-center gap-3 bg-accent text-white px-6 py-4 text-sm font-semibold hover:bg-accentsec transition"
          >
            Explore Available Safaris
            <ArrowIcon />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-mainbg text-text overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[500px] md:min-h-[620px] flex items-end">
        <img
          src={safari.image}
          alt={safari.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#071F20]/90 via-[#071F20]/35 to-[#071F20]/10" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-32 pb-16 md:pb-20">

          <Link
            to="/scheduled-safaris"
            className="inline-flex items-center gap-2 text-white/80 hover:text-accentsec text-xs mb-9 transition"
          >
            <span className="rotate-180">
              <ArrowIcon />
            </span>
            All Scheduled Safaris
          </Link>

          <div className="max-w-3xl">
            <p className="text-accentsec uppercase tracking-[0.25em] text-xs font-semibold mb-5">
              {safari.duration} · {safari.location}
            </p>

            <h1 className="font-serif text-white text-4xl sm:text-5xl md:text-7xl leading-tight mb-6">
              {safari.title}
            </h1>

            <p className="text-white/85 text-base md:text-lg leading-8 max-w-2xl mb-8">
              {safari.introduction}
            </p>

            <a
              href="#booking"
              className="inline-flex items-center gap-3 bg-accentsec text-white px-7 py-4 text-sm font-semibold hover:bg-accent transition"
            >
              Enquire About This Safari
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* QUICK INFORMATION */}
      <section className="bg-secbg border-b border-cards">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-7">
            <InfoItem label="Duration" value={safari.duration} />
            <InfoItem label="Destination" value={safari.location} />
            <InfoItem label="Departures" value={safari.departures} />
            <InfoItem label="Transport" value={safari.transport.name} />
            <InfoItem
              label="Starting Price"
              value={`KSh ${Number(safari.price).toLocaleString("en-KE")}`}
            />
          </div>
        </div>
      </section>

      {/* TOUR OVERVIEW */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

          <div>
            <SectionHeading
              eyebrow="Discover the Experience"
              title="An Unforgettable African Safari."
              description={safari.overview}
            />

            <div className="grid sm:grid-cols-2 gap-5">
              {safari.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckIcon />
                  <p className="text-text text-sm leading-6">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {safari.gallery.slice(0, 4).map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${safari.title} experience ${index + 1}`}
                loading="lazy"
                className={`w-full object-cover ${
                  index === 0 || index === 3
                    ? "h-64 md:h-80"
                    : "h-52 md:h-64"
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* ITINERARY */}
      <section className="bg-secbg py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <SectionHeading
            eyebrow="Your Journey"
            title="Explore the Itinerary."
            description="Discover what each day has in store, from scenic journeys to unforgettable wildlife encounters."
          />

          <div className="max-w-4xl">
            {safari.itinerary.map((day, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-5 md:gap-8 pb-10 last:pb-0"
              >
                <div>
                  <span className="inline-flex items-center justify-center bg-accent text-white w-12 h-12 font-serif text-xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="border-b border-cards pb-9">
                  <p className="text-accentsec text-xs font-bold uppercase tracking-widest mb-3">
                    Day {index + 1}
                  </p>

                  <h3 className="font-serif text-heading text-2xl mb-4">
                    {day.title}
                  </h3>

                  <p className="text-muted-text text-sm leading-7">
                    {day.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* INCLUSIONS & EXCLUSIONS */}
          <div className="grid md:grid-cols-2 gap-8 mt-20">
            <div className="bg-mainbg p-7 md:p-9">
              <h3 className="font-serif text-heading text-2xl mb-7">
                What's Included
              </h3>

              <div className="space-y-4">
                {safari.inclusions.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckIcon />
                    <p className="text-text text-sm leading-6">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-mainbg p-7 md:p-9">
              <h3 className="font-serif text-heading text-2xl mb-7">
                What's Excluded
              </h3>

              <div className="space-y-4">
                {safari.exclusions.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-accentsec text-sm font-bold">−</span>
                    <p className="text-text text-sm leading-6">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ACCOMMODATION & TRANSPORT */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
        <SectionHeading
          eyebrow="Travel in Comfort"
          title="Accommodation & Transport."
          description="Enjoy comfortable arrangements throughout your safari, with carefully selected accommodation and suitable safari transportation."
        />

        <div className="grid md:grid-cols-2 gap-7">

          <div className="group">
            <div className="overflow-hidden mb-6">
              <img
                src={safari.accommodation.image}
                alt={safari.accommodation.name}
                loading="lazy"
                className="w-full h-[280px] md:h-[340px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <p className="text-accent uppercase text-xs font-bold tracking-widest mb-3">
              Where You'll Stay
            </p>

            <h3 className="font-serif text-heading text-2xl mb-3">
              {safari.accommodation.name}
            </h3>

            <p className="text-muted-text text-sm leading-7">
              {safari.accommodation.description}
            </p>
          </div>

          <div className="group">
            <div className="overflow-hidden mb-6">
              <img
                src={safari.transport.image}
                alt={safari.transport.name}
                loading="lazy"
                className="w-full h-[280px] md:h-[340px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <p className="text-accent uppercase text-xs font-bold tracking-widest mb-3">
              Getting You There
            </p>

            <h3 className="font-serif text-heading text-2xl mb-3">
              {safari.transport.name}
            </h3>

            <p className="text-muted-text text-sm leading-7">
              {safari.transport.description}
            </p>
          </div>

        </div>
      </section>

      {/* PRICING & BOOKING */}
      <section id="booking" className="bg-accent py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

            <div>
              <p className="text-accentsec uppercase tracking-[0.2em] text-xs font-bold mb-4">
                Make It Happen
              </p>

              <h2 className="font-serif text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
                Your Next Adventure Starts Here.
              </h2>

              <p className="text-white/75 text-sm md:text-base leading-7 mb-8">
                Ready to experience the beauty of {safari.location}?
                Get in touch with our team and let us help you plan your
                next adventure.
              </p>

              <div className="space-y-3 text-white/85 text-sm">
                <p>✓ {safari.duration}</p>
                <p>✓ {safari.departures}</p>
                <p>✓ Guided safari experience</p>
              </div>
            </div>

            <div className="bg-mainbg p-7 md:p-10">
              <p className="text-muted-text text-xs uppercase tracking-widest font-bold mb-3">
                {safari.title}
              </p>

              <p className="font-serif text-heading text-4xl md:text-5xl mb-2">
                KSh {Number(safari.price).toLocaleString("en-KE")}
              </p>

              <p className="text-muted-text text-xs mb-7">
                Starting price per person
              </p>

              <div className="border-y border-cards py-5 mb-7 space-y-4">
                <InfoItem label="Duration" value={safari.duration} />
                <InfoItem label="Destination" value={safari.location} />
                <InfoItem label="Departures" value={safari.departures} />
              </div>

              {/* TODO: Replace with the company's actual WhatsApp number */}
              <a
                href={`https://wa.me/254700000000?text=${encodeURIComponent(
                  `Hello, I am interested in the ${safari.title}. Please share more information about availability and booking.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 bg-accentsec text-white px-6 py-4 text-sm font-semibold hover:bg-accent transition"
              >
                Enquire About This Safari
                <ArrowIcon />
              </a>

              <p className="text-muted-text text-xs text-center leading-6 mt-5">
                Final pricing and availability are subject to confirmation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BACK TO SAFARIS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <Link
          to="/scheduled-safaris"
          className="inline-flex items-center gap-3 text-accent text-sm font-semibold hover:text-accentsec transition"
        >
          <span className="rotate-180">
            <ArrowIcon />
          </span>
          Explore Other Safaris
        </Link>
      </section>

    </main>
  );
};

export default TourDetails;
