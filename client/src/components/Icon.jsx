import React from 'react'

const Icon = ({image}) => {
  return (
    <div>
        {/* icon */}
        <div className='w-9 h-9 p-1.5 rounded-full bg-bg-light flex-row-center justify-center '>
           <img src={image} width="30" height="30" />
        </div>
    </div>
  )
}

export default Icon
