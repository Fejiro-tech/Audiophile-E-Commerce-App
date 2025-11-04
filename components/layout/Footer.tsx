import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Headphones', href: '/category/headphones' },
    { name: 'Speakers', href: '/category/speakers' },
    { name: 'Earphones', href: '/category/earphones' },
  ]

  return (
    <footer className="bg-[#000000] text-white w-full flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-[1110px] flex flex-col gap-10">

        <div className="flex flex-col md:flex-row justify-between items-center md:items-start border-b border-gray-700 pb-8">
          <Image
            src="/assets/logo.svg"
            alt="logo"
            width={120}
            height={40}
            className="mb-6 md:mb-0"
          />

          <ul className="flex flex-col md:flex-row items-center gap-6 md:gap-8 uppercase text-sm tracking-widest">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-[#D87D4A] transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          <p className="text-[#948f8f] max-w-[540px] text-center md:text-left leading-relaxed">
            Audiophile is an all-in-one stop to fulfill your audio needs. We're a small team of
            music lovers and sound specialists who are devoted to helping you get the most out of
            personal audio. Come and visit our demo facility — we're open 7 days a week.
          </p>

          <div className="flex items-center gap-5 justify-center py-10">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition"
            >
              <Image
                src="/assets/shared/desktop/icon-facebook.svg"
                alt="Facebook"
                width={24}
                height={24}
              />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition"
            >
              <Image
                src="/assets/shared/desktop/icon-twitter.svg"
                alt="Twitter"
                width={24}
                height={24}
              />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition"
            >
              <Image
                src="/assets/shared/desktop/icon-instagram.svg"
                alt="Instagram"
                width={24}
                height={24}
              />
            </a>
          </div>
        </div>

  
        <div className="text-center md:text-left text-[#948f8f] text-sm mt-8">
          Copywright 2025. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
