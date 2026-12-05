
import React from "react";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "254700000000";

const experiences = [
  {
    id: 1,
    number: "01",
    title: "Wildlife & Game Drives",
    subtitle: "Get Closer to the Wonders of the Wild.",
    introduction:
      "Discover the beauty of Africa's wilderness through exciting wildlife encounters and guided game drives.",
    description:
      "Explore Kenya's remarkable national parks and wildlife reserves, where open savannahs, diverse wildlife and breathtaking landscapes create unforgettable safari experiences. From spotting elephants and giraffes to searching for lions and other iconic wildlife, every game drive offers something unique. Whether you're visiting the Maasai Mara, Amboseli or Tsavo, experience the excitement of discovering wildlife in its natural environment.",
    activities: [
      "Guided wildlife game drives",
      "Big Five wildlife viewing opportunities",
      "Sunrise and sunset game drives",
      "Scenic safari photography",
      "Guided nature and wildlife exploration",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
        alt: "Elephants in the African wilderness",
      },
      {
        src: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=800&q=85",
        alt: "Wildlife in an African safari landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=85",
        alt: "African wildlife and savannah scenery",
      },
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Beach & Coastal Holidays",
    subtitle: "Relax, Explore and Enjoy the Coast.",
    introduction:
      "Escape to beautiful coastal destinations and enjoy the perfect combination of relaxation, ocean adventures and tropical scenery.",
    description:
      "Experience the beauty of the Kenyan coast and beyond through relaxing beach holidays and exciting marine activities. From the white sandy beaches of Diani and Watamu to the tropical island atmosphere of Zanzibar, discover destinations where every day offers something to enjoy. Whether you prefer relaxing by the ocean, exploring marine life or participating in exciting water activities, we can help you plan your ideal coastal getaway.",
    activities: [
      "Beach holidays and seaside relaxation",
      "Snorkelling and diving excursions",
      "Island and boat excursions",
      "Dolphin-watching experiences",
      "Water sports and marine adventures",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",
        alt: "Beautiful tropical beach and turquoise ocean",
      },
      {
        src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=85",
        alt: "Coastal beach holiday",
      },
      {
        src: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=85",
        alt: "Tropical island and ocean scenery",
      },
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Cultural Experiences",
    subtitle: "Discover the People, Traditions and Stories Behind Every Destination.",
    introduction:
      "Go beyond sightseeing and discover the rich cultures, traditions and heritage that make every destination unique.",
    description:
      "Experience the cultural diversity of East Africa through opportunities to explore local communities, historical landmarks, traditional lifestyles and cultural heritage. Discover the traditions of the Maasai community, explore the historic streets of Zanzibar's Stone Town or experience the coastal Swahili culture. These experiences offer a deeper connection to the places you visit and the people who make them special.",
    activities: [
      "Maasai cultural visits",
      "Traditional music and dance experiences",
      "Historical and heritage tours",
      "Local community visits",
      "Swahili cultural and culinary experiences",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1000&q=85",
        alt: "African cultural heritage and traditions",
      },
      {
        src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=85",
        alt: "East African landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=85",
        alt: "Local dining and cultural experience",
      },
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Nature & Adventure",
    subtitle: "Step Outside. Explore More.",
    introduction:
      "Discover breathtaking natural landscapes and enjoy outdoor experiences designed for travellers who love exploration and adventure.",
    description:
      "From scenic landscapes and beautiful natural attractions to exciting outdoor activities, experience the adventurous side of travel. Explore nature trails, discover waterfalls, enjoy boat excursions and experience the beauty of East Africa's diverse environments. Whether you're looking for a peaceful nature escape or a more active adventure, there's always something new to discover.",
    activities: [
      "Nature walks and guided trails",
      "Hiking and outdoor exploration",
      "Boat and river excursions",
      "Scenic viewpoints and photography",
      "Marine and nature conservation experiences",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
        alt: "Dramatic mountain landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=85",
        alt: "Hikers exploring a nature trail",
      },
      {
        src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=85",
        alt: "Beautiful waterfall surrounded by nature",
      },
    ],
  },
  {
    id: 5,
    number: "05",
    title: "Family & Group Experiences",
    subtitle: "Great Journeys Are Even Better Together.",
    introduction:
      "Create lasting memories through travel experiences designed for families, friends, organisations and groups.",
    description:
      "Bring people together through memorable journeys, shared adventures and exciting group getaways. Whether you're planning a family holiday, a group safari, a friends' getaway or a company trip, Mars Tours can help coordinate an experience suited to your group's interests. Enjoy comfortable travel arrangements, exciting destinations and opportunities to create unforgettable memories together.",
    activities: [
      "Family holidays and safari adventures",
      "Friends' group getaways",
      "Corporate trips and team outings",
      "Group coastal holidays",
      "Private tours and customised travel experiences",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
        alt: "Family enjoying a holiday together",
      },
      {
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=85",
        alt: "Friends enjoying an outdoor group experience",
      },
      {
        src: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=85",
        alt: "Group travel and adventure",
      },
    ],
  },
];

const Experiences = () => {
  const enquiryLink = (experience) => {
    const message = `Hello Mars Tours, I would like to enquire about your ${experience} experience. Please share more details.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <main className="bg-mainbg text-text">
      {/* Hero Section */}
      <section className="relative flex min-h-[65vh] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85"
          alt="African safari adventure"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accentsec">
              Discover with Mars Tours
            </p>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
              More Than a Destination.
              <span className="block text-accentsec">
                It's an Experience.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Every journey offers an opportunity to discover something new.
              From unforgettable wildlife encounters and beautiful coastal
              escapes to cultural discoveries and outdoor adventures, Mars
              Tours & Adventure brings you closer to experiences worth
              remembering.
            </p>

            <a
              href="#our-experiences"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              Explore Experiences
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-highlight">
            Travel beyond the ordinary
          </p>

          <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
            Discover Experiences Worth Remembering
          </h2>

          <p className="mt-5 leading-8 text-muted-text">
            Whether you're looking for adventure, relaxation, cultural
            discoveries or memorable moments with loved ones, there's an
            experience waiting for you. Explore what inspires you and let
            us help you make it happen.
          </p>
        </div>
      </section>

      {/* Experience Categories */}
      <section
        id="our-experiences"
        className="mx-auto max-w-7xl space-y-20 px-5 pb-24 sm:px-8 lg:space-y-28 lg:px-12"
      >
        {experiences.map((experience, index) => {
          const reverse = index % 2 !== 0;

          return (
            <article
              key={experience.id}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                reverse ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Photography Gallery */}
              <div className="grid h-[420px] grid-cols-2 grid-rows-2 gap-3 sm:h-[500px]">
                <div className="row-span-2 overflow-hidden rounded-2xl">
                  <img
                    src={experience.images[0].src}
                    alt={experience.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                {experience.images.slice(1).map((image, imageIndex) => (
                  <div
                    key={imageIndex}
                    className="overflow-hidden rounded-2xl"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                ))}
              </div>

              {/* Experience Content */}
              <div className="py-2">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accentsec">
                  Experience {experience.number}
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-heading sm:text-4xl">
                  {experience.title}
                </h2>

                <h3 className="mt-4 text-lg font-semibold leading-7 text-highlight">
                  {experience.subtitle}
                </h3>

                <p className="mt-5 font-medium leading-8 text-text">
                  {experience.introduction}
                </p>

                <p className="mt-4 text-sm leading-8 text-muted-text">
                  {experience.description}
                </p>

                <div className="mt-7">
                  <h4 className="text-sm font-bold text-heading">
                    Experiences include:
                  </h4>

                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {experience.activities.map((activity, activityIndex) => (
                      <li
                        key={activityIndex}
                        className="flex items-start gap-3 text-sm leading-6 text-muted-text"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cards text-xs font-bold text-accent">
                          ✓
                        </span>
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={enquiryLink(experience.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-accent/90"
                >
                  Enquire About This Experience
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          );
        })}
      </section>

      {/* Closing CTA */}
      <section className="bg-accent px-5 py-20 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Let's make it memorable
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Your Next Great Experience Starts Here.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/80">
            Not sure which experience is right for you? Tell us what you have
            in mind, and our team will help you plan a memorable journey
            tailored to your interests, travel style and budget.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={enquiryLink("a customised travel experience")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-accentsec px-8 py-4 text-sm font-semibold text-heading transition hover:brightness-110"
            >
              Plan Your Experience
            </a>

            <Link
              to="/contact"
              className="rounded-full border border-white/50 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-accent"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Experiences;
