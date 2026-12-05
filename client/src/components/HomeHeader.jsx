import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faBars } from "@fortawesome/free-solid-svg-icons";
import MobileMenu from "./MobileMenu";
import { verifyAccessToken } from "../utils/authHelper";

import { gsap } from "gsap";
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AuthModal from "./modals/AuthModal";
import ForgotPassword from "../Auth/ForgotPassword";
import SignUp from "../Auth/SignUp";
import SignIn from "../Auth/SignIn";

gsap.registerPlugin(ScrollTrigger);

const HomeHeader = () => {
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

  /* Auth states */
  const [showSignUp, setShowSignUp] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showForgotPass, setShowForgotPass] = useState(false);
  const [signUpMessage, setSignUpMessage] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState(false);

  //Current active user
   const [activeUser, setActiveUser] = useState("");

  //Fetching active User from access token
  //  REMOVED

    //Fetching active User from access token . Future backup
    useEffect(() => {
      const loadUser = async () => {
        const user = await verifyAccessToken();
        setActiveUser(user?.username ?? null);
      };
    
      loadUser();
    }, []);
    

  //hadling switch to signIn
  const handleSwitchToSignIn = (message) => {
    setShowSignUp(false);
    setSignUpMessage(message);
    setShowSignIn(true);
  };

  //hadling switch to signUp
  const handleSwitchToSignUp = () => {
    setShowSignIn(false);
    setShowSignUp(true);
  };

  //hadling switch to forgot password
  const handleSwitchToForgotPassword = () => {
    setShowSignIn(false);
    setShowForgotPass(true);
  };


  /* GSAP HEADER COLOR SWITCHING */
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "body",
      start: "top -80%",
      onEnter: () => {
        gsap.to(".site-header", { duration: 0.3, backgroundColor: "#05010050" });
  
      },

      onLeaveBack: () => {
        gsap.to(".site-header", { duration: 0.3, backgroundColor: "transparent" });

      }
    });
  }, []);
  
  

  return (
    <>
      {/* Header */}       
      <div className="site-header w-full flex-row-center justify-between px-3 sm:pr-8 sm:pl-2 pt-2 MD:PT-4 py-1 fixed top-0 left-0 z-50 "> {/* backdrop-blur-[5px] */}

       {/* LOGO */}
       <div className='font-semibold text-text text-sm bg-[url("/MTKFullLOGO.png")] bg-cover bg-no-repeat bg-center w-20 h-10 lg:w-36 lg:h-18'></div>
       
        {/* Desktop nav */}
        <div className="md:block hidden w-fit lg:w-125">
          <ul className=" headerLink text-sm headerLink flex-row-center justify-evenly h-fit gap-3 ">
            <li><NavLink to="/" className={({ isActive }) => isActive ? "text-accent" : ""}>home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? "text-accent" : ""}>about</NavLink></li>
            <li><NavLink to="/services" className={({ isActive }) => isActive ? "text-accent" : ""}>services</NavLink></li>
            <li><NavLink to="/process" className={({ isActive }) => isActive ? "text-accent" : ""}>process</NavLink></li>
            <li><NavLink to="/projects" className={({ isActive }) => isActive ? "text-accent" : ""}>projects</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? "text-accent" : ""}>contact</NavLink></li>
          </ul>
        </div>

        {/* Action div */}
         <div className='w-fit h-12 flex-row-center sm:gap-4'>
            <div className="text-xs lg:text-sm text-bg-dark sm:mr-1 header-text">
              {activeUser 
              ? <p 
                  onClick={() => {
                    setShowSignIn(true);
                    setShowSignUp(false);
                    setOpenAcc(false);
                    setIsOpen(false);
                  }}
                ><span className="hidden sm:flex">Hi,</span> {activeUser}</p> 
              : <button
                  className="hover:text-accent duration-300 cursor-pointer text-white header-text"
                  onClick={() => {
                    setShowSignIn(true);
                    setShowSignUp(false);
                    setOpenAcc(false);
                    setIsOpen(false);
                  }}
                >Sign In</button>}
            </div>

          {/* Donate BUTTON */}
            <button className="btn-primary py-1.75 sm:py-2 scale-75 lg:scale-100">Vote Now</button>

        </div>


        {/* Mobile Menu Button */}
        <div className="mobile-menu-button md:hidden fixed top-16 left-1 z-50">
              <button onClick={() => setIsOpen(prev => !prev)}>
                  {isOpen ? (
                     ""
                  ) : (
                      <FontAwesomeIcon icon={faBars} className={` ${theme === 'dark' ? "" : "header-text" } text-xl  text-white`} />
                  )}
              </button>
        </div>
      </div>


      {/* Mobile Menu */}
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* showing login popUp */}
      {showSignIn && (
        <AuthModal isOpen={showSignIn} onClose={() => setShowSignIn(false)}>
          {/*Any popUP right here */}
          <SignIn
            signUpResponse={signUpMessage}
            closeSignIn={() => setShowSignIn(false)}
            onForgotPass={() => handleSwitchToForgotPassword()}
            onDontHaveAccount={() => handleSwitchToSignUp()}
          />
        </AuthModal>
      )}

      {/* showing signUp popUp */}
        {showSignUp && (
          <AuthModal isOpen={showSignUp} onClose={() => setShowSignUp(false)}>
            {/* Any popUP right here */}
            <SignUp
              onSuccess={handleSwitchToSignIn}
              closeSignUp={() => setShowSignUp(false)}
            />
          </AuthModal>
        )}

      {/* showing forgotPassword popUp */}
        {showForgotPass && (
          <AuthModal isOpen={showForgotPass} onClose={() => setShowForgotPass(false)}>
            {/*Any popUP right here */}
            <ForgotPassword closeForgotPass={() => setShowForgotPass(false)} />
          </AuthModal>
        )}
    
    </>
  );
};

export default HomeHeader;
