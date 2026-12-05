import { createContext, useContext, useState } from "react";

const ContestantContext= createContext();

export const ContestantProvider = ({children}) => {
  // Display the Contestant form
  const [showContestantForm, setShowContestantForm] = useState(false);

    return(
        <ContestantContext.Provider
          value={{showContestantForm, setShowContestantForm}}
        >
          {children}

        </ContestantContext.Provider>
    )
}

 export const useContestant = () => {
    const context = useContext(ContestantContext);

    if(!context){
        throw new Error(
          "useBatch must be used inside Contestant Provider"
        );
    }


    return context;
 }
