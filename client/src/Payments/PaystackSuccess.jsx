import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import AuthModal from "../components/modals/AuthModal";
import LoadingModal from "../components/modals/LoadingModal";

const PaystackSuccess = () => {
  const [isLoading, setIsLoading] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // const reference = searchParams.get("reference");
  const reference = searchParams.get("reference") || searchParams.get("trxref");

  useEffect(() => {
    if (!reference) return;

    const verifyPayment = async () => {
      setIsLoading(true);

      try {
        const res = await api.post("/paystack/verify-transaction", {reference});

        if (res.data.success) {
          localStorage.removeItem("selectedPlan");
          localStorage.removeItem("paystackReference");

          setTimeout(() => {
            navigate("/", { state: { paymentSuccess: true } });
          }, 2000);

        } else {
          navigate("/pricing", { state: { paymentFailed: true } });
        }

      } catch (error) {
        console.error(error);

        navigate("/pricing", {
          state: {
            paymentFailed: true,
            message: error.response?.data?.error || "Payment failed",
          },
        });
      }finally{
        setIsLoading(false);
      }
    };

    verifyPayment();
  }, [reference, navigate]);

  return (
    <AuthModal isOpen={isLoading} onClose={() => {}}>
      <LoadingModal
        text="Verifying your payment..."
        subText="Please wait..."
      />
    </AuthModal>
  );
};

export default PaystackSuccess;