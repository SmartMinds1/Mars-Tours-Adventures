import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../api/api";

const GoogleCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // ============================================================
    // COMPLETE GOOGLE LOGIN
    // The backend has already created the refresh-token cookie.
    // We use that cookie to request a new access token.
    // ============================================================

    const completeGoogleLogin = async () => {
      try {
        // Request a new access token using the refresh-token cookie
        const response = await axios.post(
          `${BASE_URL}/api/auth/refresh-token`,
          {},
          { withCredentials: true }
        );

        // Store authentication details exactly like normal login
        localStorage.setItem(
          "accessToken",
          response.data.accessToken
        );

        localStorage.setItem(
          "userRole",
          response.data.role
        );

        localStorage.setItem(
          "username",
          response.data.username
        );

        // Redirect according to the user's role
        if (
          response.data.role === "admin" ||
          response.data.role === "agent"
        ) {
          navigate("/admin", { replace: true });
        } else {
          navigate("/", { replace: true });
        }

      } catch (error) {
        // Google login could not be completed
        console.error(
          "Google login completion failed:",
          error.response?.data || error.message
        );

        // Send the user back to login
        navigate("/login", { replace: true });
      }
    };

    completeGoogleLogin();
  }, [navigate]);

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
        <p className="text-text">Completing Google sign in...</p>
    </div>
  );
};

export default GoogleCallback;

