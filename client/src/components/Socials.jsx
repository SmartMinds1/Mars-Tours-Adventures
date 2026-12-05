import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faWhatsapp,
    faXTwitter,
    faInstagram,
    faFacebookF,
    faTiktok,
  } from '@fortawesome/free-brands-svg-icons';

const Socials = ()=>{
    return(
        <div>
            <div className="sm:w-70 w-50 h-12 flex-row-center justify-evenly list-none">

                {/* WhatsApp */}
                <a
                href={`https://wa.me/254720348870?text=${encodeURIComponent("")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                >
                <FontAwesomeIcon icon={faWhatsapp} className="myIcons" />
                </a>

                {/* X / Twitter */}
                <a
                href="https://x.com/MissTourism_Ke"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                >
                <FontAwesomeIcon icon={faXTwitter} className="myIcons" />
                </a>

                {/* Instagram */}
                <a
                href="https://www.instagram.com/misstourismkenya/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                >
                <FontAwesomeIcon icon={faInstagram} className="myIcons" />
                </a>

                {/* Facebook */}
                <a
                href="https://www.facebook.com/share/1KaEHhbVob/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                >
                <FontAwesomeIcon icon={faFacebookF} className="myIcons" />
                </a>

                {/* TikTok */}
                <a
                href="https://www.tiktok.com/@misstourismkenyaofficial?_r=1&_t=ZS-99Qon0K6cD4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                >
                <FontAwesomeIcon icon={faTiktok} className="myIcons" />
                </a>
            </div>
        </div>
    );
}

export default Socials