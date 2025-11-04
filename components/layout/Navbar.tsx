"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CartModal from '@/components/carts/CartsModal'
import { useAppContext } from '@/context/AppContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { fetchActiveCategory } = useAppContext()

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Headphones', href: '/category/headphones' },
    { name: 'Speakers', href: '/category/speakers' },
    { name: 'Earphones', href: '/category/earphones' },
  ]

  return (
    <header className="w-full bg-[#0f0f0f] flex items-center justify-center px-6 relative z-50">
      <nav className="w-[90%] max-w-[1110px] flex justify-between items-center border-b border-gray-700 py-6 relative">

        <button
          aria-label="Toggle Menu"
          onClick={() => setIsOpen(!isOpen)}
          className="block md:hidden"
        >
          <Image src="/assets/hamburger.svg" alt="Menu" width={24} height={24} />
        </button>

        <Link href="/" className="flex items-center">
          <Image src="/assets/logo.svg" alt="logo" width={100} height={30} priority />
        </Link>

        <ul className="hidden md:flex items-center gap-8 uppercase text-sm tracking-widest text-white">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="hover:text-[#D87D4A] transition-colors">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <button
          aria-label="Cart"
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="relative cursor-pointer"
        >
          <Image
            src="/assets/shared/desktop/icon-cart.svg"
            alt="Cart icon"
            width={22}
            height={22}
          />
        </button>

        {isCartOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setIsCartOpen(false)}
            ></div>

            <div className="absolute right-0 top-[30px] z-50">
              <CartModal  />
            </div>
          </>
        )}
      </nav>

      {isOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-[#1a1a1a] text-white flex flex-col items-center py-6 space-y-6 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="uppercase text-sm tracking-widest hover:text-[#D87D4A] transition"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

export default Navbar
