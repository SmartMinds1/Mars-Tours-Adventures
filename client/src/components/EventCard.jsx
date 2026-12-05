import React from 'react'

const EventCard = ({date, month, event, location, info }) => {
  return (
    <div className='w-70 h-97 pb-4 rounded-2xl bg-bg mt-8'>
        {/* Image div */}
        <div className='w-full h-45 bg-bg rounded-2xl p-3'>
            <div className='flex-col-center w-12 h-12 bg-bg-light rounded-full '>
                <span className='font-bold leading-4 text-sm pt-2.5'>{date}</span>
                <span className='text-accent text-xs font-medium'>{month}</span>
            </div>
        </div>
        <div className='px-5'>
            <p className='text-text font-semibold mt-2 mb-1 line-clamp-1'>{event}</p>
            <div className='w-full flex-row-center mb-1'>
                <p className='text-[13.5px] text-accent'>{location}</p>
            </div>
            <p className='text-text-muted mb-5 text-[15px] line-clamp-3'>{info}</p>
            {event === "Annual Charity Golf" ?
                <button className='btn-primary px-8'>Register</button>
                :
                <button className='btn-primary px-8 bg-bg-light text-text'>learn more</button>
             }
        </div>
    </div>
 
  )
}

export default EventCard
