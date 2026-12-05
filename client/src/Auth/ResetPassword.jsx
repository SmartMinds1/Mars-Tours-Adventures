// This is a landing page where the user is directed to enter their new password after resetting.
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "../api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import LoadingModal from "../components/modals/LoadingModal";
import AuthModal from "../components/modals/AuthModal";

const ResetPassword = () => {
  //loading state
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { token } = useParams(); // Get token from the URL
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // useNavigate hook for navigation

  useEffect(() => {
    if (!token) {
      setError("Invalid token.");
    }
  }, [token]);

  const handlePasswordReset = async (e) => {
    e.preventDefault();

    if (!newPassword || newPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    //show loading state
      setIsLoading(true);

    try {
      const response = await axios.post(
        `${BASE_URL}/api/auth/reset-password/${token}`,
        { newPassword }
      );
      setMessage(response.data.message);
      setError("");
      setTimeout(() => {
        navigate("/"); // Redirect to login after successful reset
      }, 2000);
    } catch (error) {
      setMessage("");
      setError(error.response?.data?.message || "Something went wrong.");
    }finally{
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-row-center justify-center w-full h-screen bg-bg-dark">
    <div className="bg-soft-white h-110 sm:h-130 w-80 sm:w-90 rounded-lg p-6">
        {/* Header */}
          <div className="w-full flex-row-center justify-start mb-6">
            <h2 className='text-xl'>Almost there...</h2>
          </div>

          <p className='text-lg text-text pl-3 mb-4'>Let's resolve this!</p>

          <form onSubmit={handlePasswordReset} className='h-40 flex-col-start justify-evenly p-4 '>
              <div className="bg-bg flex-row-center pr-2 w-full">
                <input
                  className='outline-accent/50 outline-1 rounded bg-bg-light w-full p-2 mr-2 text-sm tracking-wide'
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  size="35"
                  maxLength="40"
                  required
                />
                <span onClick={() => setShowPassword(prev => !prev)}>
                   <FontAwesomeIcon className="text-xs text-text" icon={showPassword ? faEyeSlash : faEye} />
                </span>
              </div>
              <button type="submit" className="w-full p-2 bg-accent rounded-md green-shadow cursor-pointer mt-6 text-white hover:opacity-95">Reset Password</button>
          </form>
          {message && <p className="text-sm text-[#30cc2f] text-center">{message}</p>}
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
        </div>

        {/*  Displaying the loading modal */}
          <AuthModal isOpen={isLoading} onClose={() => {}}>
            <LoadingModal
                text="Reseting your PASSWORD..."
                subText="Please wait"                
            />
          </AuthModal> 
    </div>
  );
};

export default ResetPassword;
