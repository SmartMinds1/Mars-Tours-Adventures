import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faBars, 
  faMoon,
  faSun
} from "@fortawesome/free-solid-svg-icons";

import MobileMenu from "./MobileMenu";
import { verifyAccessToken } from "../utils/authHelper";
import { jwtDecode } from "jwt-decode";
import AuthModal from "../components/modals/AuthModal";
import SignUp from "../pages/SignUp";
import SignIn from "../pages/SignIn";
import ForgotPassword from "../pages/ForgotPassword";
import { NavLink } from "react-router-dom";

const Header = () => {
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
  useEffect(() => {
    const loadUser = async () => {
      //get user from verified token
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

  return (
  <>
    <div className='w-full flex-row-center justify-between px-3 sm:px-8 py-1 fixed top-0 left-0 z-50 bg-white'>

      {/* LOGO */}
      <div className='font-semibold text-text text-sm bg-[url("/Logo.png")] bg-cover bg-center w-30 h-10 md:w-46 md:h-14 bg-white'></div>
       
      {/* Desktop nav */}
        <div className="hidden sm:block w-[45%] md:w-[40%] lg:w-[30%]">
          <ul className="text-black text-sm tracking-wide flex-row-center justify-evenly h-fit headerLink">
            <li><NavLink to="/" className={({ isActive }) => isActive ? "text-accent" : ""}>home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? "text-accent" : ""}>about</NavLink></li>
            <li><NavLink to="/contestants" className={({ isActive }) => isActive ? "text-accent" : ""}>contestants</NavLink></li>
            <li><NavLink to="/involved" className={({ isActive }) => isActive ? "text-accent" : ""}>get involved</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? "text-accent" : ""}>contact</NavLink></li>
          </ul>
        </div>

       {/* Action div */}
       <div className='w-fit h-12 flex-row-center sm:gap-4'>
          <div className="text-xs md:text-sm text-black/80 sm:mr-1 cursor-pointer">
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
                className="hover:text-accent duration-300 cursor-pointer text-black/80"
                onClick={() => {
                  setShowSignIn(true);
                  setShowSignUp(false);
                  setOpenAcc(false);
                  setIsOpen(false);
                }}
              >Sign In</button>}
          </div>

          {/* Donate BUTTON */}
          <button className="btn-primary py-1.75 sm:py-2 scale-75 sm:scale-100">Vote Now</button>

          {/* THEME BUTTON */}
          <button className="cursor-pointer" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} >
             {theme === 'light' ? <FontAwesomeIcon icon={faMoon} className="text-black/80"/> : <FontAwesomeIcon icon={faSun} className="text-accent/80"/> }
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

export default Header;
