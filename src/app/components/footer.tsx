import { Heebo } from 'next/font/google';
import { FaFacebookSquare, FaInstagram, FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import React from 'react'
import Link from 'next/dist/client/link';

const heebo = Heebo({ subsets: ['latin'] })

const Footer = () => {
  return (
    <div className={`bg-lightpink min-h-[160px] sm:min-h-[200px] lg:h-[243px] flex flex-col justify-center items-center space-y-3 px-6 py-8 ${heebo.className}`}>
      <div className="flex space-x-3">
        <Link href={""} aria-label="Facebook">
          <FaFacebookSquare className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] hover:text-mypink transition-colors" />
        </Link>
        <Link href={""} aria-label="Instagram">
          <FaInstagram className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] hover:text-mypink transition-colors" />
        </Link>
        <Link href={""} aria-label="Twitter">
          <FaTwitter className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] hover:text-mypink transition-colors" />
        </Link>
        <Link href={""} aria-label="LinkedIn">
          <FaLinkedin className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] hover:text-mypink transition-colors" />
        </Link>
      </div>
      <p className="text-sm sm:text-base text-center">Copyright ©2026 All rights reserved</p>
    </div>
  );
}

export default Footer