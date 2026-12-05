import React, { useState, useEffect } from "react";
import Alert from "../components/modals/Alert";
import axios from "axios";
import AuthModal from "../components/modals/AuthModal";
import { BASE_URL } from "../api/api";
import LoadingModal from "../components/modals/LoadingModal";

const ForgotPassword = ({closeForgotPass}) => {
  //loading state
  const [isLoading, setIsLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [responseMessage, setResponseMessage] = useState("");

  //setting up a simple modal to show our response message nicely
  const[showModal, setShowModal] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();

  //show loading state
    setIsLoading(true);
    setShowModal(false); 
    setResponseMessage("");

    try {
      const response = await axios.post(
        `${BASE_URL}/api/auth/forgot-password`,
        {
          email: email.trim().toLowerCase(), //sending 'email' key
        }
      );
      setResponseMessage(response.data.message);
    } catch (error) {
      setResponseMessage(error.response?.data?.message || "Something went wrong. Please try again later");
    }finally {
          setIsLoading(false); // unlock UI
    }
  };

  // Show modal only when responseMessage changes and is not empty
  useEffect(() => {
    if (responseMessage) {
      setShowModal(true);
    }
  }, [responseMessage]);

  return (
    <>
      <div className="bg-soft-white h-110 sm:h-130 w-80 sm:w-90 rounded-lg p-6">
          {/* Header */}
            <div className="w-full flex-row-center justify-between mb-16">
              <h2 className='text-2xl font-semibold text-accent'>OOPS!</h2>
              <button onClick={closeForgotPass} className="bg-bg-dark w-6 h-6 rounded-full cursor-pointer hover:opacity-45">✕</button>
            </div>

            <p className='text-2xl pl-3 mb-4 text-black'>Let's resolve this!</p>

            <p className="pl-4 text-black">Enter your email</p>
          {/* SignIn Form */}
            <form onSubmit={handleReset} className='h-40 flex-col-start justify-evenly p-4 '>
                  <div className="w-full">
                    <input
                      className='outline-black/50 outline-1 rounded text-black w-full p-2 text-sm tracking-wide'
                      type="email"
                      name="email"
                      size="35"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete='on'
                      maxLength="40"
                      required
                    />
                  </div>
              
                  <button type="submit" className="w-full p-2 bg-accent rounded-md green-shadow cursor-pointer mt-6 text-white hover:opacity-95">Reset Password</button>
            </form>    
       </div>
      
  {/*  Displaying the response messsage using a popUP */}
        <AuthModal isOpen={showModal} onClose={() => {
                setShowModal(false); 
                setResponseMessage("");//reset so that to trigger useEffect on the second time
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
                text="Sending reset instructions..."
                subText="Check your email in a moment"                
            />
        </AuthModal>         
  </>
  );
};

export default ForgotPassword;
