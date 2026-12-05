import React, { useRef } from "react";
import { gsap } from "gsap";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faHouse,  
  faAngleRight,
  faPhoneAlt,
  faChartBar,
  faPaperclip,
  faUserCircle,
  faNewspaper
} from "@fortawesome/free-solid-svg-icons";
import { useGSAP } from "@gsap/react";
import LogoutButton from "../dashboard/logoutButton"

export default function MobileMenu({ isOpen, setIsOpen }) {
  const menuRef = useRef(null);

  useGSAP(() => {

    if (!menuRef.current) return;
    if (isOpen) {
      gsap.fromTo(
        menuRef.current,
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.5, ease: "power3.out" }
      );

    } else {
      gsap.to(menuRef.current, {
        x: "100%",
        opacity: 0,
        duration: 0.4,
        ease: "power3.in"
      });
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="w-full h-screen overflow-y-hidden overflow-x-hidden fixed top-0 right-0 z-50 sm:hidden pointer-events-none"> {/* 8.25 */}
        <div
          ref={menuRef}
          className="bg-bg absolute top-0 right-0 w-full h-full text-text p-2 flex flex-col items-center z-50 opacity-0 pointer-events-auto" /* top-8 */
        >

        <div className="w-full flex-row-start justify-between pt-3">
            {/* LOGO */}
            <div className='font-semibold text-text text-sm bg-[url("/MTKFullLOGO.png")] bg-cover bg-no-repeat bg-center w-20 h-10 md:w-36 md:h-18'></div>
            
            {/* MOBILE MENU */}
            <div className="mobile-menu-button sm:hidden w-fit flex-row-center justify-between pr-2">
                <button onClick={() => setIsOpen(prev => !prev)}>
                    {isOpen ? (
                      <button className="bg-bg-light w-6 h-6 rounded-full cursor-pointer hover:opacity-45 text-text/80 ml-1 mt-4 font-extralight text-lg">✕</button>
                    ) : ""}
                </button>
            </div>
        </div>

          <div className="font-semibold sm:text-lg border-b border-accent/40 w-[96%] mt-4 pb-2">Miss Tourism<span className="text-4xl font-light text-accent font-longcang"> KENYA</span></div>

        <div className="w-full h-full flex flex-col items-start justify-between pb-2">
            <ul className="text-sm flex flex-col justify-start gap-8 pt-12 w-[95%] h-full mobileList rounded-lg text-text ">
              <li onClick={handleClose}>
                <NavLink to="/" className="w-full flex items-center justify-between">
                  <span className="text-text text-xs tracking-wide flex items-center gap-2">
                    <FontAwesomeIcon icon={faHouse} className="text-sm text-accent" />
                    Home
                  </span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-text-muted" />
                </NavLink>
              </li>
    
              <li onClick={handleClose}>
                <NavLink to="/about" className="w-full flex items-center justify-between">
                  <span className="text-text text-xs tracking-wide flex items-center gap-2">
                    <FontAwesomeIcon icon={faPaperclip} className="text-sm text-accent" />
                    About
                  </span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-text-muted" />
                </NavLink>
              </li>
    
              <li onClick={handleClose}>
                <NavLink to="/contestants" className="w-full flex items-center justify-between">
                  <span className="text-text text-xs tracking-wide flex items-center gap-2">
                    <FontAwesomeIcon icon={faUserCircle} className="text-sm text-accent" />
                    Contestants
                  </span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-text-muted" />
                </NavLink>
              </li>
    
              <li onClick={handleClose}>
                <NavLink to="/involved" className="w-full flex items-center justify-between">
                  <span className="text-text text-xs tracking-wide flex items-center gap-2">
                    <FontAwesomeIcon icon={faChartBar} className="text-sm text-accent" />
                    Get Involved
                  </span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-text-muted" />
                </NavLink>
              </li>

              <li onClick={handleClose}>
                <NavLink to="/news_events" className="w-full flex items-center justify-between">
                  <span className="text-text text-xs tracking-wide flex items-center gap-2">
                    <FontAwesomeIcon icon={faNewspaper} className="text-sm text-accent" />
                    News & Events
                  </span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-text-muted" />
                </NavLink>
              </li>
    
              <li onClick={handleClose}>
                <NavLink to="/contact" className="w-full flex items-center justify-between">
                  <span className="text-text text-xs tracking-wide flex items-center gap-2">
                    <FontAwesomeIcon icon={faPhoneAlt} className="text-sm text-accent" />
                    Contact
                  </span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-text-muted" />
                </NavLink>
              </li>
            </ul>
            <LogoutButton/>
      </div>

      </div>
    </div>
  );
}
