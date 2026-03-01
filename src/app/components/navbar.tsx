import React from 'react'
import { Inter } from 'next/font/google'
import Link from 'next/dist/client/link'

const inter = Inter({ subsets: ['latin'] })

const Navbar = () => {
  const NavItems = [
    { name: "Home", Link: "#" },
    { name: "Blog", Link: "#" },
    { name: "Contacts", Link: "#" },
  ];

  return (
    <nav className={`${inter.className} w-full px-6 sm:px-10 lg:px-[66px] py-5 lg:py-[28px]`}>
      <ul className="flex items-center justify-end font-medium text-[16px] sm:text-[18px] lg:text-[20px] space-x-4 sm:space-x-6">
        {NavItems.map((item, index) => (
          <li key={index} className="hover:text-mypink transition-colors">
            <Link href={item.Link}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar