import React from 'react'
import Icon from './Icon'

const ContactCard = ({icon, title, description, contact, action}) => {
  return (
    <div className='w-full rounded-md  lg:w-full xl:w-72 h-fit p-4 bg-bg shadow-md flex flex-col-start justify-evenly gap-2 mt-2'>
        <div className='w-full'> <Icon image={icon}/> </div>
        <div className='w-full text-start'>
            <p className='text-base text-text font-semibold tracking-wide mb-1'>{title}</p>
            <p className='text-sm text-text-muted tracking-wide'>{description}</p>
            <p className='text-sm text-accent mt-3 tracking-wide '>{contact}</p>
            <button onClick={action}></button>
        </div>
    </div>
  )
}

export default ContactCard
