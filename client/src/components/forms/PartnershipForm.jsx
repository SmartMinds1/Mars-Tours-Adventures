import React, { useState } from "react";

const PartnershipForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    email: "",
    preferredTier: "",
    interest: "",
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

    console.log("Sponsor enquiry:", formData);
  };

  return (
    <div className="w-full sm:w-[80%] md:w-1/2 lg:w-fit bg-accent-light/2 px-2 md:px-5 py-10 md:py-16 text-center sm:px-8">
      <div className="mx-auto w-full max-w-110">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto grid w-full gap-4"
        >
          {/* Name + Organisation */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full rounded-xs border border-[rgba(201,168,76,0.2)] bg-[rgba(245,240,232,0.08)] px-5 py-3.5 font-['DM_Sans'] text-[0.9rem] text-[#F5F0E8] outline-none transition-colors placeholder:text-[rgba(245,240,232,0.3)] focus:border-[#7e7e7d]"
            />

            <input
              type="text"
              name="organisation"
              value={formData.organisation}
              onChange={handleChange}
              placeholder="Company / Organisation"
              className="w-full rounded-xs border border-[rgba(201,168,76,0.2)] bg-[rgba(245,240,232,0.08)] px-5 py-3.5 font-['DM_Sans'] text-[0.9rem] text-[#F5F0E8] outline-none transition-colors placeholder:text-[rgba(245,240,232,0.3)] focus:border-[#C9A84C]"
            />
          </div>

          {/* Email */}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full rounded-xs border border-[rgba(201,168,76,0.2)] bg-[rgba(245,240,232,0.08)] px-5 py-3.5 font-['DM_Sans'] text-[0.9rem] text-[#F5F0E8] outline-none transition-colors placeholder:text-[rgba(245,240,232,0.3)] focus:border-[#C9A84C]"
          />

          {/* Preferred Tier */}
          <input
            type="text"
            name="preferredTier"
            value={formData.preferredTier}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full rounded-xs border border-[rgba(201,168,76,0.2)] bg-[rgba(245,240,232,0.08)] px-5 py-3.5 font-['DM_Sans'] text-[0.9rem] text-[#F5F0E8] outline-none transition-colors placeholder:text-[rgba(245,240,232,0.3)] focus:border-[#C9A84C]"
          />

          {/* Interest */}
          <textarea
            name="interest"
            value={formData.interest}
            onChange={handleChange}
            placeholder="Tell us about your interest in partnering with Miss Tourism Kenya..."
            rows={4}
            className="min-h-25 w-full resize-y rounded-xs border border-[rgba(201,168,76,0.2)] bg-[rgba(245,240,232,0.08)] px-5 py-3.5 font-['DM_Sans'] text-[0.9rem] leading-relaxed text-[#F5F0E8] outline-none transition-colors placeholder:text-[rgba(245,240,232,0.3)] focus:border-[#C9A84C]"
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xs cursor-pointer bg-[#C9A84C] px-5 py-4 font-['DM_Sans'] text-[0.8rem] font-semibold uppercase tracking-widest text-[#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2C97E] hover:shadow-[0_8px_24px_rgba(201,168,76,0.3)] mt-4"
          >
            Send Enquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default PartnershipForm;