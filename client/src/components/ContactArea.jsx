import React, { useState, useEffect } from 'react'
import api from "../api/axiosInstance"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faMobilePhone } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

import { gsap } from "gsap";
import { useGSAP } from '@gsap/react'
import AuthModal from './modals/AuthModal'
import Alert from './modals/Alert'
import LoadingModal from './modals/LoadingModal'

import MailCheck from "../assets/MailCheck.svg?react";
import Smartphone from "../assets/Smartphone.svg?react";
import Whatsapp from "../assets/Whatsapp.svg?react";

import ContactForm from './forms/ContactForm';
import Socials from './Socials';

const ContactArea = () => {
    //loading state
     const [isLoading, setIsLoading] = useState(false);

    //Setting up our feedback modal
    const [showModal, setShowModal] = useState(false);
    const[responseMessage, setResponseMessage] = useState("");

    //state controlled inputs
     const[formData, setFormData] = useState({username:"", email:"", phone:"", message:""});
     
    //The handle change function inserts user inputs to the formdata
       const handleChange = (e)=>{
        setFormData({...formData, [e.target.name]: e.target.value})
      }

      //handleSubmit sends the user inputs to the database
      const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("submitting user message", formData);

        const payload = {
          ...formData,
          phone: formData.phone.replace(/\s+/g, "")
        };

      //initialize loading
       setIsLoading(true);
       setShowModal(false); 
       setResponseMessage("");

     try {
          const response = await api.post(`/messages`, payload);
          setResponseMessage(response.data.message);
          setFormData({username:"", email:"", phone:"", message:""});
          }
              
          catch(error){
            setResponseMessage("ERROR! sending message, try again later!");
          }finally{
            setIsLoading(false);
          } 
      }

  /* Animating contact page landing text */
      useGSAP(() => {
        gsap.fromTo( '.para',
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            delay: 0.3,
            stagger: 0.3
          }
        );
      }, []);


  // Show modal only when responseMessage changes and is not empty
      useEffect(() => {
        if (responseMessage) {
            setShowModal(true);
        }
      }, [responseMessage]);


  return (
    <>
      <div className='mt-6'>
        {/* SECTION 1 */}
        <div className=" w-full md:w-[98%] m-auto flex flex-col items-center md:flex-row justify-center pt-16 text-center lg:text-left md:pt-12 h-fit xl:h-screen lg:pl-[8%]">

            <ContactForm/>

            <div className='w-[90%] md:w-[46%]  pb-10 m-auto h-full pt-8 sm:pt-16 md:pt-0 lg:pt-20 sm:pl-10 md:pl-0 flex flex-col justify-end'>
                <p className='text-text text-3xl font-jost font-semibold w-full text-left'>Talk to us,</p>
                <p className='w-full h-fit text-text-muted text-left mt-2 '>
                    Have a question, partnership idea, contestant enquiry or something you'd like to share? 
                    Reach out to the Miss Tourism Kenya team and we'll be happy to connect with you.
                </p>

                  {/*  Contact channels */}
                    <div className='w-full lg:w-2/3  m-auto h-fit pt-8 text-text font-light mt-4'>
                      <div className='flex-row-center gap-4  w-70 para'> 
                          <div className='normalIconBox '> 
                             <Smartphone className="normalIcon" />
                          </div>
                          <div className='text-left'>
                              <p className='text-text font-medium'> Ms Mercy King'ori</p>
                              <p className='text-text-muted text-[15px]'> +254 720348870</p>
                          </div>
                      </div>
                      <br />
                      <div className='flex-row-center gap-4 w-70 para'> 
                          <div className='normalIconBox '> 
                             <MailCheck className="normalIcon" />
                          </div>
                          <div className='text-left'>
                              <p className='text-text font-medium'>Email</p>
                              <p className='text-text-muted text-[15px]'>misstourismkenyaofficial@gmail.com </p>
                              <p className='text-text-muted text-[15px]'>info@misstourismkenyaofficial.ke</p>
                          </div>
                      </div>
                      <br />
                      <a   
                        href={`https://wa.me/254720348870?text=${encodeURIComponent("")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                      <div className='flex-row-center gap-4  w-70 para'> 
                          <div className='normalIconBox '> 
                             <Whatsapp className="normalIcon" />
                          </div>
                          <div className='text-left'>
                              <p className='text-text font-medium'>Whatsapp</p>
                              <p className='text-text-muted text-[15px]' > Chat on Whatsapp</p>
                          </div>
                      </div>
                      </a>

                  </div>
                  <p className='text-text-muted mb-2 mt-6 text-left md:mt-0'>Follow us :</p>
                  {/* Socials */}
                   <Socials/>

            </div>
        </div>
    </div>        
        {/*  Displaying feedback message */}
              <AuthModal isOpen={showModal} onClose={() => {
                      setShowModal(false); 
                      setResponseMessage("");//reset so that to trigger useEffect
                  }}>

                  <Alert onClose={() => {
                      setShowModal(false); 
                      setResponseMessage("");
                  }}
                  >
                
                <p className="responseMessage">{responseMessage}</p>
                
                  </Alert>
              </AuthModal>

        {/*  Displaying the loading modal */}
                <AuthModal isOpen={isLoading} onClose={() => {}}>
                  <LoadingModal
                     text="Submitting Your Message..."
                     subText="Please wait..."
                  />
                </AuthModal>
    </>
  )
}

export default ContactArea