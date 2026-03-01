"use client";

import { Heebo } from 'next/font/google';
import Image from 'next/image';
import React, { useState } from 'react';
import CourseSearchModal from './CourseSearchModal';

const heebo = Heebo({ subsets: ['latin'] });

const Hero = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Mobile: stack vertically. Desktop (lg+): side by side */}
      <div className="w-full max-w-[1030px] mx-auto px-6 py-10 lg:py-[66px] flex flex-col-reverse lg:flex-row justify-between items-center gap-10 lg:gap-0">

        {/* Text + Button */}
        <div className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-5 lg:w-[580px]">
          <h1 className={`${heebo.className} font-black text-[32px] sm:text-[40px] lg:text-[48px] text-myblack`}>
            College Predictor
            <br />
            Courses and Fee Structure
          </h1>
          <p className={`${heebo.className} text-[14px] sm:text-[16px] text-myblack max-w-[480px]`}>
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. Velit officia consequat duis enim velit mollit. Exercitation
            veniam consequat sunt nostrud amet.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className={`${heebo.className} w-[205px] h-[50px] text-[16px] bg-mypink font-medium rounded-lg text-white shadow-md shadow-black/60 transition-opacity hover:opacity-90 active:scale-95`}
          >
            🎓 Search Courses
          </button>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center lg:w-[392px] lg:h-[399px]">
          <Image
            className="rounded-full object-cover w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] lg:w-[391px] lg:h-[391px]"
            src={"/assets/hero-img1.png"}
            alt="hero-img1"
            height={391}
            width={391}
          />
        </div>

      </div>

      {modalOpen && (
        <CourseSearchModal onClose={() => setModalOpen(false)} />
      )}
    </>
  );
};

export default Hero;