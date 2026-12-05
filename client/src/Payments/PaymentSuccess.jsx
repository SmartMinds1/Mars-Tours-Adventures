import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance"; // adjust path
import AuthModal from "../components/modals/AuthModal";
import LoadingModal from "../components/modals/LoadingModal";

const PaymentSuccess = () => {
  //loading state
   const [isLoading, setIsLoading] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");
  const plan = localStorage.getItem("selectedPlan");

  useEffect(() => {
    if (!token) return;

    const capturePayment = async () => {
      setIsLoading(true);

      try {
        const res = await api.post("/paypal/capture-order", {
          orderID: token,
          packageType: plan,
        });

        const data = res.data;

        if (data.success) {
          // Clean up after success
          localStorage.removeItem("selectedPlan");

          // clear BEFORE navigating
          localStorage.removeItem("paymentFailed");
          localStorage.removeItem("paymentErrorMessage");

          setTimeout(() => {
            navigate("/", { state: { paymentSuccess: true } });
          }, 3000);

        } else {
          // clear BEFORE navigating
          localStorage.removeItem("paymentSuccess");
          setIsLoading(false);
          navigate("/pricing", { state: { paymentFailed: true } });
        }

      } catch (error) {
        console.error(error);

        const message =
          error.response?.data?.message || "Payment failed";

        navigate("/pricing", {
          state: { paymentFailed: true, message },
        });
      }
    };

    capturePayment();
  }, [token, navigate, plan]);

   return(
      <div>  
      {/*  Displaying the loading modal */}
        <AuthModal isOpen={isLoading} onClose={() => {}}>
              <LoadingModal
                    text="Processing your payment..."
                    subText="Please wait..."
              />
        </AuthModal>
      </div>
   );
};

export default PaymentSuccess;


