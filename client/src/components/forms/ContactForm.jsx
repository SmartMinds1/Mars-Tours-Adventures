import React, { useState } from "react";

const ContactForm = () => {
    //Form states
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      
      const [isSubmitting, setIsSubmitting] = useState(false);
      
      const handleChange = (e) => {
        const { name, value } = e.target;
      
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
      };
      
      const handleSubmit = async (e) => {
        e.preventDefault();
      
        try {
          setIsSubmitting(true);
      
          console.log("Contact form:", formData);
      
          // API request here
        } catch (error) {
          console.error("Failed to send message:", error);
        } finally {
          setIsSubmitting(false);
        }
      };
    

  return (
      <div className="w-[95%] md:w-95 lg:w-120 m-auto bg-accent-light/2 px-3.5 py-12 text-center sm:px-8">
        <p className='w-full text-left text-text text-xl leading-2 font-jost mb-8'>Ready for a Quick chat?</p>
        <div className="mx-auto w-full md:max-w-110">
          <form
            onSubmit={handleSubmit}
            className="w-full grid gap-4"
          >
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full bg-[#f5f0e8]/8 border border-[#c9a84c]/20 text-[#f5f0e8] text-[0.9rem] px-5 py-3.5 rounded-sm outline-none transition-colors focus:border-[#c9a84c] placeholder:text-[#f5f0e8]/30"
              />
      
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full bg-[#f5f0e8]/8 border border-[#c9a84c]/20 text-[#f5f0e8] text-[0.9rem] px-5 py-3.5 rounded-sm outline-none transition-colors focus:border-[#c9a84c] placeholder:text-[#f5f0e8]/30"
              />
            </div>
      
            {/* Subject */}
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full bg-[#f5f0e8]/8 border border-[#c9a84c]/20 text-[#f5f0e8] text-[0.9rem] px-5 py-3.5 rounded-sm outline-none transition-colors focus:border-[#c9a84c] placeholder:text-[#f5f0e8]/30"
            />
      
            {/* Message */}
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              required
              rows={6}
              className="w-full bg-[#f5f0e8]/8 border border-[#c9a84c]/20 text-[#f5f0e8] text-[0.9rem] px-5 py-3.5 rounded-sm outline-none transition-colors focus:border-[#c9a84c] placeholder:text-[#f5f0e8]/30 resize-y min-h-37.5"
            />
      
            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-fit px-10 py-3.5 bg-[#c9a84c] text-[#0d0d0d] text-sm font-semibold tracking-wide transition-all duration-200 hover:bg-[#d8b85b] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>

        </div>
      </div>
    );
  };
  
  export default ContactForm;