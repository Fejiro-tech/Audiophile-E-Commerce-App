import Image from "next/image";
import React from "react";
import Footer2 from "../Footer2";

const Zx9Speaker = () => {
  return (
    <section className="bg-white flex flex-col gap-20 justify-center items-center p-6 md:p-10">

      {/* === ZX9 SPEAKER SECTION === */}
      <div className="relative bg-[#D87D4A] w-full max-w-[1110px] h-auto md:h-[560px] overflow-hidden rounded-lg flex flex-col justify-center md:justify-end items-center md:items-start text-center md:text-left px-6 md:px-20 py-16 md:py-0">

        {/* Background pattern */}
        <div
          className="absolute inset-0 bg-no-repeat bg-left-top scale-[1.5] md:scale-100 opacity-40"
          style={{
            backgroundImage: "url('/assets/home/desktop/pattern-circles.svg')",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row justify-center md:justify-around items-center w-full gap-10">
          <Image
            src="/assets/home/desktop/image-speaker-zx9.svg"
            alt="ZX9 Speaker"
            width={300}
            height={300}
            className="drop-shadow-xl mb-8 md:mb-0"
          />

          <div className="text-white max-w-sm py-10 md:py-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              ZX9 <br /> SPEAKER
            </h2>
            <p className="text-gray-200 mb-6 text-sm md:text-base">
              Upgrade to premium speakers that are phenomenally built to deliver
              truly remarkable sound.
            </p>
            <button className="bg-black text-white py-3 px-8 tracking-widest uppercase text-sm hover:bg-gray-800 transition">
              See Product
            </button>
          </div>
        </div>
      </div>

      {/* === ZX7 SPEAKER SECTION === */}
      <div className="relative w-full max-w-[1110px] h-80 flex items-center pl-6 md:pl-20 rounded-lg overflow-hidden">
        <Image
          src="/assets/home/desktop/image-speaker-zx7.jpg"
          alt="ZX7 Speaker"
          fill
          className="object-cover absolute inset-0"
        />

        <div className="text-left max-w-sm relative z-10">
          <h2 className="text-xl md:text-2xl font-semibold mb-6 leading-tight text-black">
            ZX7 SPEAKER
          </h2>
          <button className="text-black border border-black py-3 px-8 tracking-widest uppercase text-sm hover:bg-gray-900 hover:text-white transition">
            See Product
          </button>
        </div>
      </div>

      {/* === YX1 EARPHONES SECTION === */}
<div className="w-full max-w-[1110px] flex flex-row md:gap-8  md:flex-nowrap">
  {/* Image box */}
  <div className="w-full md:w-1/2 h-64 md:h-80">
    <Image
      src="/assets/home/desktop/image-earphones-yx1.jpg"
      alt="earphones"
      width={540}
      height={320}
      className="w-full h-full object-cover rounded-lg"
    />
  </div>

  {/* Text box */}
  <div className="w-full md:w-1/2 h-64 md:h-80 bg-[#F1F1F1] flex flex-col justify-center items-center md:items-start px-6 md:px-10 rounded-lg">
    <h2 className="text-lg md:text-2xl font-semibold mb-4 md:mb-6 leading-tight text-black">
      YX1 EARPHONES
    </h2>
    <button className="bg-black text-white py-3 px-8 tracking-widest uppercase text-sm hover:bg-gray-800 transition">
      See Product
    </button>
  </div>
</div>


      <Footer2 />
    </section>
  );
};

export default Zx9Speaker;
