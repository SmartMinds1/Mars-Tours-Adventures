import { faUser, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const PricingCard = ({packageName, packagePrice, packageDes, cta, children, onSubscribe}) => {
    return(
        <div className="w-fit h-fit flex flex-col gap-2 items-center hover:bg-primary-light transition-all duration-300 ">
            <div className="shadow-accent/10 shadow bg-linear-to-br from-primary-dark to-primary-light/50 w-75 sm:w-65 h-130 rounded-lg flex flex-col items-center justify-between hover:shadow-2xl transition-all duration-400">
              {/* first section */}
                  <div className="w-[94%] mt-2 h-[30%] border-b border-primary-light rounded-md flex flex-col items-center justify-evenly p-2 ">
                    <h3 className="w-full text-2xl text-bg-dark/80  font-bold">{packageName} </h3>
                    <p className="text-sm text-bg-dark/80 text-left w-full"><FontAwesomeIcon icon={faUser} className="text-sm"/> {packageDes}</p>
                    <p className="w-full text-bg"> <span className="text-accent font-light text-2xl ">$</span><span className="font-extrabold text-3xl font-sans">{packagePrice}</span> <span className="font-extralight text-base text-bg-dark/80">/mo</span></p>
                  </div>
              {/* Features section */}
                  <div className="w-full text-bg-dark/80 h-[55%] p-5">
                    <p className="font-bold w-full mb-3 ">Features</p>
                    {children}
                  </div>

              {/* CTA */}
                <button onClick={onSubscribe} className="w-[90%] h-10 bg-transparent text-bg-dark border border-accent/50 shadow-lg rounded-lg mt-4 mb-4 hover:bg-accent duration-200 hover:text-background cursor-pointer flex-col-center justify-center">
                  {cta}
                </button>

            </div>

        </div>
       )
    }

export default PricingCard
