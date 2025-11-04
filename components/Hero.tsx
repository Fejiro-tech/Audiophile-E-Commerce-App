import { Manrope } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const manrope = Manrope({ subsets: ["latin"] });

export default function Home() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Headphones", href: "/category/headphones" },
    { name: "Speakers", href: "/category/speakers" },
    { name: "Earphones", href: "/category/earphones" },
  ];

  return (
    <div className="w-full min-h-screen relative text-white">

      <div
        className="
            w-full min-h-screen bg-cover bg-center relative flex flex-col
            bg-[url('/assets/home/mobile/image-header.jpg')]
            md:bg-[url('/assets/home/desktop/image-hero.jpg')]
            // lg:bg-[url('/assets/home/desktop/image-hero.jpg')]
        "
        >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 flex flex-col md:items-start justify-center md:justify-start mt-32 max-w-[1110px] w-full px-6 md:px-0 md:text-left text-center mx-auto">
            <h3 className="text-[#928a8a] tracking-widest uppercase text-sm mb-2">
                NEW PRODUCT
            </h3>
            <h2 className={`${manrope.className} text-4xl md:text-6xl font-bold tracking-wide mb-4 max-w-[600px]`}>
                XX99 MARK II HEADPHONES
            </h2>
            <p className="text-sm md:text-base max-w-[500px] mb-6 text-[#d3d3d3]">
                Experience natural, lifelike audio and exceptional <br/> build quality made for the passionate music<br/> enthusiast.
            </p>
            <div>
                <button className={`${manrope.className} bg-[#D87D4A] py-4 px-8 uppercase font-medium text-sm tracking-wider`}>
                SEE PRODUCT
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}
