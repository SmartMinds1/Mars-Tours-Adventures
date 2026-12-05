import React from 'react'
import { Link } from "react-router-dom";

const BookBtn = () => {
  return (
    <div>
        <Link to="/hotel-bookings" className="inline-flex items-center gap-3 rounded-md bg-accent px-7 py-4 text-sm font-semibold text-white transition hover:bg-accent/90">
            Explore Accommodation <span aria-hidden="true">→</span>
        </Link>
    </div>
  )
}

export default BookBtn
