
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";

const Test = () => {
  //  THEME
const [theme, setTheme] = useState('light');

useEffect(() => {
  const root = document.documentElement;

  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}, [theme]);


  const destinations = [
    {
      name: "Maasai Mara",
      category: "WILDLIFE SAFARI",
      image:
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900",
      description: "Experience the breathtaking beauty of Africa's wilderness.",
      price: "From $450",
    },
    {
      name: "Amboseli National Park",
      category: "NATURE & WILDLIFE",
      image:
        "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=900",
      description: "Discover iconic elephants beneath the mighty Kilimanjaro.",
      price: "From $320",
    },
    {
      name: "Diani Beach",
      category: "COASTAL ESCAPE",
      image:
        "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=900",
      description: "Unwind along pristine white beaches and turquoise waters.",
      price: "From $280",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-mainbg)] text-[var(--color-text)]">

      {/* NAVIGATION */}
      <nav className="border-b border-white/10 bg-[var(--color-secbg)]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold tracking-widest text-[var(--color-heading)]">
            WILD<span className="text-[var(--color-accent)]">.</span>
          </a>

          <div className="hidden md:flex gap-8 text-sm">
            <a href="#" className="text-[var(--color-accent)]">Home</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition">Destinations</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition">Experiences</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition">About Us</a>
          </div>

          {/* THEME BUTTON */}
          <button className="cursor-pointer" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} >
             {theme === 'light' ? <FontAwesomeIcon icon={faMoon} className="text-black/80"/> : <FontAwesomeIcon icon={faSun} className="text-accent/80"/> }
          </button>

          <button className="bg-[var(--color-accent)] text-[var(--color-mainbg)] px-5 py-3 text-sm font-semibold hover:bg-[var(--color-heading)] transition">
            Book a Trip
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=2000"
          alt="African safari landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F20]/95 via-[#071F20]/70 to-[#071F20]/20" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-28">
          <p className="text-[var(--color-accent)] uppercase tracking-[0.3em] text-xs mb-6 font-semibold">
            Discover the extraordinary
          </p>

          <h1 className="max-w-3xl text-5xl md:text-7xl font-bold text-[var(--color-heading)] leading-tight">
            Beyond the
            <span className="block text-[var(--color-accent)] italic font-serif">
              Ordinary.
            </span>
          </h1>

          <p className="max-w-xl mt-7 text-lg leading-8 text-[var(--color-text)]">
            Journey into the heart of Africa. Explore breathtaking
            landscapes, extraordinary wildlife and unforgettable experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <button className="bg-[var(--color-accent)] text-[var(--color-mainbg)] px-8 py-4 font-semibold hover:bg-[var(--color-heading)] transition">
              Explore Destinations →
            </button>

            <button className="border border-[var(--color-heading)]/50 text-[var(--color-heading)] px-8 py-4 hover:bg-white/10 transition">
              Our Story
            </button>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-[var(--color-highlight)] uppercase tracking-[0.25em] text-xs font-bold mb-5">
            The art of exploration
          </p>

          <h2 className="text-4xl md:text-5xl text-[var(--color-heading)] font-bold leading-tight">
            Africa is calling.
            <span className="text-[var(--color-accent)] italic font-serif"> Are you ready?</span>
          </h2>

          <p className="mt-6 leading-8">
            We create meaningful travel experiences that bring you closer
            to nature, culture and the remarkable beauty of Africa.
            Every journey tells a story worth remembering.
          </p>

          <a href="#" className="inline-block mt-8 text-[var(--color-accent)] border-b border-[var(--color-accent)] pb-2 hover:text-[var(--color-heading)] transition">
            Discover our approach →
          </a>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1000"
            alt="African wilderness"
            className="w-full h-[400px] object-cover rounded-sm"
          />
          <div className="absolute -bottom-5 -left-5 bg-[var(--color-highlight)] p-7">
            <p className="text-4xl font-bold text-[var(--color-heading)]">15+</p>
            <p className="text-sm text-white">Years of exploration</p>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-secbg py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12">
            <div>
              <p className="text-accent text-xs tracking-[0.25em] uppercase font-bold mb-4">
                Explore the possibilities
              </p>
              <h2 className="text-4xl font-bold text-heading">
                Featured Destinations
              </h2>
            </div>

            <a href="#" className="text-[var(--color-accent)] hover:text-[var(--color-heading)] transition">
              View all destinations →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="bg-[var(--color-cards)] group overflow-hidden"
              >
                <div className="overflow-hidden h-64">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-7">
                  <p className="text-xs text-[var(--color-highlight)] tracking-widest font-bold">
                    {destination.category}
                  </p>

                  <h3 className="text-2xl text-[var(--color-heading)] font-semibold mt-3">
                    {destination.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7">
                    {destination.description}
                  </p>

                  <div className="border-t border-white/10 mt-6 pt-5 flex justify-between items-center">
                    <span className="text-[var(--color-accent)] font-semibold">
                      {destination.price}
                    </span>
                    <a href="#" className="text-sm text-[var(--color-heading)] hover:text-[var(--color-accent)] transition">
                      Explore →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-[var(--color-cards)] border border-white/5 px-8 py-16 md:p-20 text-center">
          <p className="text-[var(--color-highlight)] text-xs tracking-[0.3em] uppercase font-bold">
            Your next adventure awaits
          </p>

          <h2 className="text-4xl md:text-5xl text-[var(--color-heading)] font-bold mt-5">
            Let's make memories.
          </h2>

          <p className="max-w-xl mx-auto mt-5 leading-8">
            The world is full of extraordinary places. Let us help you
            discover your next unforgettable experience.
          </p>

          <button className="mt-9 bg-[var(--color-accent)] text-[var(--color-mainbg)] px-9 py-4 font-bold hover:bg-[var(--color-heading)] transition">
            Start Planning →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--color-secbg)] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-5">
          <h3 className="text-xl font-bold tracking-widest text-[var(--color-heading)]">
            WILD<span className="text-[var(--color-accent)]">.</span>
          </h3>

          <p className="text-sm">
            © 2026 Wild Adventures. All rights reserved.
          </p>

          <p className="text-sm text-[var(--color-accent)]">
            Explore. Experience. Remember.
          </p>
        </div>
      </footer>

    </main>
  );
};

export default Test;
