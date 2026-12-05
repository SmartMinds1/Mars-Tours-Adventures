import React, { useState } from "react";
import PricingCard from "./PricingCard";
import { oneConnection, threeConnections, twoConnections} from "../../constants";
import AuthModal from "./modals/AuthModal";
import Alert from "./modals/Alert";
import LoadingModal from "./modals/LoadingModal";
import api from "../api/axiosInstance";
import PaymentMethod from "./modals/paymentMethod";


const PricingManager = () => {
const [showPaymentModal, setShowPaymentModal] = useState(false);
const [selectedPlan, setSelectedPlan] = useState(null);
const [selectedConns, setSelectedConns] = useState(null);

//loading state
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

//Setting up our feedback modal
  const[responseMessage, setResponseMessage] = useState("");

//switching connection type
  const [connection, setConnection] = useState(oneConnection)
  const plans = Object.values(connection);
  


//HANDLING SUBSCRIPTION
const handleSubscribeClick = (plan, conns) => {
  setSelectedPlan(plan);
  setSelectedConns(conns)
  setShowPaymentModal(true);
};
   

const handleProviderSelect = async (provider) => {
  setShowPaymentModal(false);
  setIsLoading(true);

  try {
    localStorage.setItem("selectedPlan", selectedPlan);

    if (provider === "paypal") {
      const res = await api.post("/paypal/create-order", {
        plan: selectedPlan,
        conns: selectedConns,
      });

      const data = res.data;

      if (data.url) {
        window.location.href = data.url;
      }
    }

    if (provider === "paystack") {
      const res = await api.post("/paystack/create-transaction", {
        plan: selectedPlan,
        conns: selectedConns,
      });

      const data = res.data;

      const { url, reference } = data;

      localStorage.setItem("paystackReference", reference);

      window.location.href = url;
    }
  } catch (error) {
    console.error(error);
    setResponseMessage(
      error.response?.data?.message || "Payment failed"
    );
    setShowAlert(true);
  } finally {
    setIsLoading(false);
  }
};


    return(
      <>
        <div className="bg-background flex-col-center justify-center">
            <br /><br /><br /><br />

           {/* Pricing SECTION */}
             <div className="sm:mt-8">
                <p className="header"><span>|</span> Get <span className="font-light">Your plan </span></p>
                <p className="m-auto mt-4 text-bg-dark/80 w-[90%] md:w-[80%] text-md text-center  tracking-wide font-light">There's always a special plan for you! Join us now & be part of the great team</p>
             </div>

           {/* Connections Bar */}
                <div className='w-[90%] sm:w-[70%] xl:w-[40%] lg:w-[50%] h-14 p-1 sm:p-2 bg-primary-dark rounded-4xl m-auto shadow-md sm:mb-4 mt-12 '>
                    <ul className='flex-row-center justify-evenly flex-nowrap overflow-x-auto overflow-y-hidden text-maintext h-full w-full productLink text-sm '>
                        <li onClick={() => setConnection(oneConnection)}  className={`${connection === oneConnection ? "bg-primary-light" : ""}`}>1 Conn</li>
                        <li onClick={() => setConnection(twoConnections)}   className={`${connection === twoConnections ? "bg-primary-light" : ""}`}>2 Conns</li>
                        <li onClick={() => setConnection(threeConnections)} className={`${connection === threeConnections ? "bg-primary-light" : ""}`}>3 Conns</li>
                    </ul>
                </div>

             <br /><br />
             
             <div className="w-[98%] sm:w-[80%] lg:w-fit h-fit m-auto flex-row-center flex-wrap lg:flex-nowrap justify-evenly gap-6">
                {plans.map((pkg, index) => {
                // Extract the features array dynamically
                const features = Object.values(pkg).find(val => Array.isArray(val));

                return (
                <PricingCard
                    key={index}
                    packageName={pkg.packageName}
                    packagePrice={pkg.packagePrice}
                    packageConns={pkg.connections}
                    packageDes={pkg.packageDes}
                    cta={pkg.cta}
                    onSubscribe={() => handleSubscribeClick(pkg.packageName, pkg.connections)}
                    >
                    <ul className="h-fit text-sm">
                        {features.map((item, i) => (
                        <li key={i} className="mb-3 flex-row-center justify-start gap-3 text-[13px] tracking-wider text-text">
                            <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                            {item.plan}
                        </li>
                        ))}
                    </ul>
                    
                </PricingCard>

                );
            })}
        </div>
    </div>


    {/*  Displaying feedback message */}
      <AuthModal isOpen={showAlert} onClose={() => {
              setShowAlert(false); 
              setResponseMessage("");//reset so that to trigger useEffect
          }}>

          <Alert onClose={() => {
              setShowAlert(false); 
              setResponseMessage("");
          }}
          >
              <p className="responseMessage">{responseMessage}</p>
          </Alert>
      </AuthModal>

    {/*  Displaying the loading modal */}
      <AuthModal isOpen={isLoading} onClose={() => {}}>
          <LoadingModal
          text="Initiating Payments..."
          subText="Please wait as we process your request" 
          />
      </AuthModal>

     {/* PAYMENT METHOD MODAL  */}
      <AuthModal isOpen={showPaymentModal} onClose={() => setShowPaymentModal(false)}>
          <PaymentMethod
              isOpen={showPaymentModal}
              onClose={() => setShowPaymentModal(false)}
              onSelect={handleProviderSelect}
          />
      </AuthModal>

    </>
  );
}

export default PricingManager;