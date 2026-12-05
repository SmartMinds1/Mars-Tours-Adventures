
import React from "react";
import { Link } from "react-router-dom";

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85",
  story: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
  trust: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1800&q=85",
};

const values = [
  {
    number: "01",
    title: "Customer Commitment",
    description:
      "Putting our travellers' needs and experiences at the heart of every journey.",
  },
  {
    number: "02",
    title: "Reliability",
    description:
      "Building lasting trust through dependable service and thoughtful planning.",
  },
  {
    number: "03",
    title: "Quality",
    description:
      "Paying attention to the details that make every travel experience special.",
  },
  {
    number: "04",
    title: "Exploration",
    description:
      "Inspiring discovery, adventure and meaningful connections with new places.",
  },
];

const ArrowIcon = () => (
  <svg
    className="w-4 h-4"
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

const About = () => {
  return (
    <main className="bg-mainbg text-text overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[520px] md:min-h-[620px] flex items-center">
        <img
          src={IMAGES.hero}
          alt="African safari landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#071F20]/65" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-24">
          <div className="max-w-3xl">
            <p className="text-accentsec uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold mb-5">
              About Mars Tours & Adventure
            </p>

            <h1 className="font-serif text-heading text-4xl sm:text-5xl md:text-7xl leading-[1.1] mb-7">
              Every Journey Has a Story.{" "}
              <span className="text-accentsec italic">
                Let Us Help You Create Yours.
              </span>
            </h1>

            <p className="text-white/85 text-base md:text-lg leading-8 max-w-2xl mb-9">
              We are passionate about creating memorable travel experiences
              across Africa and beyond. Discover new places, connect with
              nature and create memories that last.
            </p>

            <Link
              to="/experiences"
              className="inline-flex items-center gap-3 bg-accentsec text-white px-7 py-4 text-sm font-semibold hover:bg-accent transition duration-300"
            >
              Explore Our Experiences
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div className="relative">
            <img
              src={IMAGES.story}
              alt="Beautiful African natural landscape"
              className="w-full h-[380px] md:h-[520px] object-cover"
              loading="lazy"
            />

            <div className="absolute -bottom-5 -right-3 md:-right-6 bg-accent text-white p-6 md:p-8 max-w-[210px]">
              <p className="font-serif text-2xl md:text-3xl mb-2">
                Explore.
                <br />
                Experience.
                <br />
                Remember.
              </p>
              <p className="text-white/70 text-xs tracking-wider uppercase">
                The spirit of travel
              </p>
            </div>
          </div>

          <div className="md:py-8">
            <p className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-4">
              Our Story
            </p>

            <h2 className="font-serif text-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-7">
              Driven by a Passion for Discovery.
            </h2>

            <div className="space-y-5 text-text leading-8 text-sm sm:text-base">
              <p>
                Mars Tours & Adventure was built around a simple idea:
                travel should be more than visiting places. It should be
                about discovering new experiences, connecting with nature
                and creating memories that last.
              </p>

              <p>
                We bring together destination knowledge, thoughtful
                planning and a passion for hospitality to help travellers
                experience the very best of every journey.
              </p>

              <p>
                From the African wilderness to beautiful coastal
                destinations, we aim to make every trip comfortable,
                enjoyable and memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR IDENTITY */}
      <section className="bg-secbg py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="max-w-2xl mx-auto text-center mb-14 md:mb-20">
            <p className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-4">
              What Guides Us
            </p>

            <h2 className="font-serif text-heading text-3xl sm:text-4xl md:text-5xl mb-5">
              The Values Behind Every Journey.
            </h2>

            <p className="text-muted-text leading-7 text-sm sm:text-base">
              Our approach to travel is shaped by what we believe matters
              most: meaningful experiences, reliable service and a genuine
              passion for exploration.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            <div className="bg-mainbg p-8 md:p-10 border-t-2 border-accent">
              <span className="text-accentsec text-xs font-bold tracking-[0.2em] uppercase">
                01 / Our Mission
              </span>

              <h3 className="font-serif text-heading text-2xl md:text-3xl mt-5 mb-4">
                Creating Meaningful Experiences.
              </h3>

              <p className="text-text text-sm md:text-base leading-7">
                To create memorable and rewarding travel experiences
                through personalised service, thoughtful planning and a
                passion for discovering the world.
              </p>
            </div>

            <div className="bg-mainbg p-8 md:p-10 border-t-2 border-accentsec">
              <span className="text-accentsec text-xs font-bold tracking-[0.2em] uppercase">
                02 / Our Vision
              </span>

              <h3 className="font-serif text-heading text-2xl md:text-3xl mt-5 mb-4">
                Inspiring a World of Discovery.
              </h3>

              <p className="text-text text-sm md:text-base leading-7">
                To become a trusted travel partner, inspiring people to
                explore Africa and the world through exceptional journeys
                and meaningful experiences.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-3">
                  Our Principles
                </p>
                <h3 className="font-serif text-heading text-3xl md:text-4xl">
                  Our Core Values
                </h3>
              </div>

              <p className="text-muted-text text-sm max-w-sm leading-6">
                The principles that shape how we plan, serve and create
                experiences for our travellers.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((value) => (
                <div
                  key={value.number}
                  className="border-t border-cards pt-6"
                >
                  <span className="text-accentsec font-serif text-3xl">
                    {value.number}
                  </span>

                  <h4 className="text-heading font-semibold text-lg mt-5 mb-3">
                    {value.title}
                  </h4>

                  <p className="text-muted-text text-sm leading-7">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* WHY TRUST US */}
      <section className="relative min-h-[560px] flex items-center">
        <img
          src={IMAGES.trust}
          alt="African wildlife in its natural habitat"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-[#071F20]/75" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-20">
          <div className="max-w-2xl">
            <p className="text-accentsec uppercase tracking-[0.2em] text-xs font-bold mb-5">
              Your Journey Matters
            </p>

            <h2 className="font-serif text-heading text-3xl sm:text-4xl md:text-6xl leading-tight mb-7">
              More Than a Trip.{" "}
              <span className="text-accentsec italic">
                A Travel Experience You Can Trust.
              </span>
            </h2>

            <p className="text-white/80 leading-8 text-sm sm:text-base mb-8">
              Every journey deserves careful attention. We focus on
              understanding your travel needs, helping you choose suitable
              experiences and making the planning process as smooth as
              possible.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10 text-white/90 text-sm">
              {[
                "Thoughtfully planned experiences",
                "Personalised travel assistance",
                "A range of destinations",
                "Comfortable and enjoyable journeys",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="text-accentsec">✓</span>
                  {item}
                </div>
              ))}
            </div>

            <div className="border-t border-white/20 pt-8">
              <p className="text-accentsec uppercase tracking-[0.2em] text-xs font-bold mb-3">
                Traveller Feedback
              </p>

              <h3 className="font-serif text-heading text-2xl sm:text-3xl mb-3">
                Don't Just Take Our Word for It.
              </h3>

              <p className="text-white/75 text-sm leading-7 mb-6 max-w-lg">
                Discover what travellers are saying about their experiences
                with Mars Tours & Adventure.
              </p>

              {/* TODO: Replace with the company's verified Google Reviews URL */}
              <a
                href="https://www.google.com/search?q=Mars+Tours+%26+Adventure+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-accentsec text-white px-7 py-4 text-sm font-semibold hover:bg-accent transition duration-300"
              >
                Explore Our Google Reviews
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
