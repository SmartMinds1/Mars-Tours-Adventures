
import React, { useState } from "react";

const WHATSAPP_NUMBER = "254700000000"; // Replace with the actual Mars Tours number

const contactDetails = [
  {
    title: "Call Us",
    description: "Speak directly with our team.",
    value: "+254 XXX XXX XXX",
    link: "tel:+254XXXXXXXXX",
    icon: "phone",
  },
  {
    title: "Email Us",
    description: "Send us your travel questions.",
    value: "info@marstours.co.ke",
    link: "mailto:info@marstours.co.ke",
    icon: "mail",
  },
  {
    title: "Visit Us",
    description: "We would be happy to welcome you.",
    value: "Your physical business address",
    link: "https://www.google.com/maps",
    icon: "location",
  },
  {
    title: "WhatsApp",
    description: "Chat with us about your next trip.",
    value: "Chat With Our Team",
    link: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: "message",
  },
];

const socialLinks = [
  { name: "Facebook", url: "#" },
  { name: "Instagram", url: "#" },
  { name: "TikTok", url: "#" },
];

const experiences = [
  "Wildlife & Game Drives",
  "Beach & Coastal Holidays",
  "Cultural Experiences",
  "Nature & Adventure",
  "Family & Group Experiences",
  "Other / Not Sure Yet",
];

const faqs = [
  {
    question: "How do I book a safari or holiday package?",
    answer:
      "You can book by contacting our team directly or submitting an enquiry through our website. We'll guide you through the available packages, travel arrangements and booking process.",
  },
  {
    question: "Can I request a customised travel package?",
    answer:
      "Absolutely! We can help arrange travel experiences based on your preferred destination, travel dates, budget and interests.",
  },
  {
    question: "Are your scheduled safaris available throughout the year?",
    answer:
      "Our scheduled safaris operate on specific departure dates. Availability may vary depending on the destination and season. Contact us to confirm upcoming departures.",
  },
  {
    question: "Can I book a private safari or group trip?",
    answer:
      "Yes. You can enquire about private safaris, family holidays, group trips and other travel arrangements suited to your needs.",
  },
  {
    question: "What is included in your safari packages?",
    answer:
      "Package inclusions vary depending on the destination and itinerary. We will provide a breakdown of accommodation, transport, activities, meals and other inclusions when sharing your quotation.",
  },
  {
    question: "How far in advance should I make a booking?",
    answer:
      "We recommend booking as early as possible, especially during peak travel seasons, to allow enough time to confirm availability and make the necessary arrangements.",
  },
  {
    question: "Can you assist with accommodation arrangements?",
    answer:
      "Yes. Let us know your preferred destination and accommodation requirements, and our team can assist with suitable options.",
  },
];

// Simple reusable icon component
const ContactIcon = ({ type }) => {
  const common = {
    width: 23,
    height: 23,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.06 10.9a16 16 0 0 0 4.04 4.04l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8 11h.01M12 11h.01M16 11h.01" />
      </>
    ),
  };

  return <svg {...common}>{icons[type]}</svg>;
};

// Reusable contact information card
const ContactCard = ({ item }) => (
  <a
    href={item.link}
    target={item.icon === "location" ? "_blank" : undefined}
    rel={item.icon === "location" ? "noreferrer" : undefined}
    className="group flex items-start gap-4 rounded-xl border border-accent/10 bg-secbg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
  >
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
      <ContactIcon type={item.icon} />
    </div>

    <div className="min-w-0">
      <h3 className="font-semibold text-heading">{item.title}</h3>
      <p className="mt-1 text-sm text-muted-text">{item.description}</p>
      <p className="mt-3 break-words text-sm font-medium text-accent">
        {item.value}
      </p>
    </div>
  </a>
);

// Reusable FAQ accordion item
const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-accent/15">
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-5 py-5 text-left"
      aria-expanded={isOpen}
    >
      <span className="font-medium text-heading transition-colors hover:text-accent">
        {question}
      </span>

      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform duration-300 ${
          isOpen ? "rotate-45" : ""
        }`}
      >
        <span className="text-xl leading-none">+</span>
      </span>
    </button>

    <div
      className={`grid transition-all duration-300 ${
        isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
      }`}
    >
      <div className="overflow-hidden">
        <p className="max-w-3xl text-sm leading-7 text-muted-text">
          {answer}
        </p>
      </div>
    </div>
  </div>
);

const Contact = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
    experience: "",
    travelDate: "",
    returnDate: "",
    travellers: "1",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Mars Tours & Adventure!

I would like to make a travel enquiry.

Full Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}

Destination: ${formData.destination}
Preferred Experience: ${formData.experience}
Travel Date: ${formData.travelDate}
Return Date: ${formData.returnDate}
Number of Travellers: ${formData.travellers}

Additional Information:
${formData.message || "Not provided"}

I look forward to hearing from you.
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-mainbg">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-accent py-24 text-white md:py-32">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl px-5 text-center md:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accentsec">
            Contact Mars Tours
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Let's Plan Your Next Adventure.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
            Whether you're planning a wildlife safari, a relaxing coastal
            holiday or a memorable group adventure, our team is ready to help.
            Get in touch and let's create an experience worth remembering.
          </p>

          <a
            href="#enquiry"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-accentsec px-7 py-4 text-sm font-semibold text-heading transition hover:bg-white"
          >
            Send Us an Enquiry
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Get In Touch
            </span>

            <h2 className="mt-4 font-serif text-3xl text-heading md:text-4xl">
              We'd Love to Hear From You.
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted-text md:text-base">
              Have a question, need assistance or ready to start planning your
              next trip? Reach out through any of the channels below. We'll be
              happy to assist you.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item) => (
              <ContactCard key={item.title} item={item} />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-xl bg-cards/60 px-6 py-7 md:flex-row md:px-9">
            <div>
              <h3 className="font-serif text-xl text-heading">
                Connect With Us
              </h3>
              <p className="mt-2 text-sm text-muted-text">
                Follow our journey and discover more travel inspiration.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-accent/20 px-5 py-3 text-sm font-medium text-heading transition hover:bg-accent hover:text-white"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="enquiry" className="scroll-mt-24 bg-secbg py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 md:px-10">

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Start Planning
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-heading md:text-4xl">
              Tell Us About Your Travel Plans.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted-text md:text-base">
              Every great journey starts with a plan. Tell us a little about
              the experience you're looking for, and our team will get back to
              you with suitable options and a quotation.
            </p>

            <div className="mt-9 border-l-2 border-accentsec pl-5">
              <p className="font-serif text-xl italic leading-relaxed text-heading">
                "The best journeys begin with a simple conversation."
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-accent/10 bg-mainbg p-6 md:p-9"
          >
            <div className="mb-8">
              <h3 className="font-serif text-2xl text-heading">
                Travel Enquiry Form
              </h3>
              <p className="mt-2 text-sm text-muted-text">
                Fill in the details below and we'll help you plan your trip.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {/* FULL NAME */}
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
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted-text/70 focus:border-accent"
                />
              </div>

              {/* EMAIL */}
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
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted-text/70 focus:border-accent"
                />
              </div>

              {/* PHONE */}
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
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted-text/70 focus:border-accent"
                />
              </div>

              {/* DESTINATION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-heading">
                  Preferred Destination *
                </label>
                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Where would you like to go?"
                  required
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted-text/70 focus:border-accent"
                />
              </div>

              {/* EXPERIENCE */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-heading">
                  Preferred Experience *
                </label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition focus:border-accent"
                >
                  <option value="">Select an experience</option>
                  {experiences.map((experience) => (
                    <option key={experience} value={experience}>
                      {experience}
                    </option>
                  ))}
                </select>
              </div>

              {/* TRAVEL DATE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-heading">
                  Travel Date *
                </label>
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition focus:border-accent"
                />
              </div>

              {/* RETURN DATE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-heading">
                  Return Date
                </label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  min={formData.travelDate || new Date().toISOString().split("T")[0]}
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition focus:border-accent"
                />
              </div>

              {/* TRAVELLERS */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-heading">
                  Number of Travellers *
                </label>
                <input
                  type="number"
                  name="travellers"
                  value={formData.travellers}
                  onChange={handleChange}
                  min="1"
                  max="100"
                  required
                  className="w-full rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition focus:border-accent"
                />
              </div>

              {/* ADDITIONAL MESSAGE */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-heading">
                  Additional Information
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us more about your travel plans, preferences or any questions you may have..."
                  className="w-full resize-none rounded-md border border-accent/15 bg-secbg px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted-text/70 focus:border-accent"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-md bg-accent px-6 py-4 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              Send Enquiry
              <span aria-hidden="true">→</span>
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-muted-text">
              Your enquiry will be prepared and sent to our team through
              WhatsApp.
            </p>
          </form>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 md:px-10">

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Travel Guide
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-heading md:text-4xl">
              Frequently Asked Questions.
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted-text md:text-base">
              Planning a trip often comes with a few questions. We've answered
              some of the common ones below to help you prepare for your next
              adventure.
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-accent transition hover:text-accentsec"
            >
              Still Have Questions? Talk to Us
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div>
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onClick={() =>
                  setOpenFAQ(openFAQ === index ? -1 : index)
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-accent px-5 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accentsec">
            Your Journey Begins Here
          </span>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
            Your Next Adventure Is Just a Conversation Away.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
            Have something special in mind? Let's talk about it. Reach out to
            Mars Tours & Adventure and take the first step towards your next
            unforgettable journey.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-accentsec px-8 py-4 text-sm font-semibold text-heading transition hover:bg-white"
          >
            Contact Our Team
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

    </main>
  );
};

export default Contact;
