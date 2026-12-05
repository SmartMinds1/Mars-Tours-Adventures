import React, {useState, useRef} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp, faCircleQuestion, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

//GSAP
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react"

const FAQcard = ({faqAns, faqTitle, question, answer})=>{
    const [toggleIcon, setToggleIcon] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    //ref to each box
    const faqRef = useRef(null);
       
    //cards  
      useGSAP(() => {
        gsap.fromTo(
          faqRef.current,// all boxes
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.3,
            scrollTrigger: {
              trigger: faqRef.current, // first box triggers all
              start: "top 90%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }, []);


    return(
      <>

<div className="bg-accent-light/2 border-b border-[#c9a84c]/10 overflow-hidden w-[92%] lg:w-200 m-auto">
      {/* Question */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-4 px-3 md:px-6 py-5 text-left bg-transparent border-none text-[#f5f0e8] transition-colors duration-200 hover:text-[#c9a84c]"
      >
        <span className="text-sm md:text-[15px] leading-relaxed">
          {/* <FontAwesomeIcon icon={faCircleQuestion} className="text-2xl text-accent/80 translate-y-1 mr-2" /> */}
          {question}
        </span>

        {/* Plus Icon */}
        <span
          className={`shrink-0 ml-4 text-xl text-[#c9a84c] transition-transform duration-300 ${
            isOpen ? "rotate-45" : "rotate-0"
          }`}
        >
          +
        </span>
      </button>

      {/* Answer */}
      <div
        className={`grid transition-[grid-template-rows,padding] duration-400 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] px-6 pb-5"
            : "grid-rows-[0fr] px-6 pb-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-[13.6px] text-[#f5f0e8]/60 leading-[1.8]">
            {answer}
          </p>
        </div>
      </div>
    </div>
    </>
    )
}

export default FAQcard



