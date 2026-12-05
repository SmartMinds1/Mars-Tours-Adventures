import React from "react";

const Alert = ({children, onClose})=>{

    return(
        <div className="w-40 bg-white rounded-lg shadow-xl px-8 py-6 flex flex-col items-center gap-4 min-w-70">
            {/* icon */}
            <div className='w-14 h-14 p-1 rounded-full bg-secondary/10 flex-row-center justify-center '>
              <img src="/CircleAlert.png" width="40" height="40" />
            </div>

            <div>
               <div className="w-[80%] text-center m-auto mb-2 text-text-muted"> {children} </div>
            </div>
            <button className="w-16 h-8 rounded bg-secondary text-bg-light text-sm hover:brightness-95 transition-all duration-300 cursor-pointer" onClick={onClose} >close</button>
        </div>
    );
}
export default Alert