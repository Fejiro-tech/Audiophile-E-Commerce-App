import React from 'react'
import Image from 'next/image'

const Footer2 = () => {
  return (
    <section className="w-full max-w-[1110px] mx-auto min-h-[500px] flex flex-col-reverse md:flex-row items-center md:items-stretch gap-10 md:px-0">
        <div className="w-full md:w-1/2 flex flex-col gap-4 items-center md:items-start justify-center text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-semibold leading-tight text-black">
            BRINGING YOU THE <br />
            <span className="text-[#D87D4A]">BEST</span> AUDIO GEAR
            </h2>

            <p className="max-w-[345px] text-[12px] md:text-base text-gray-500">
            Located at the heart of New York City, Audiophile is the premier store
            for high end headphones, earphones, speakers, and audio accessories.
            We have a large showroom and luxury demonstration rooms available for
            you to browse and experience a wide range of our products. Stop by our
            store to meet some of the fantastic people who make Audiophile the
            best place to buy your portable audio equipment.
            </p>
        </div>

        <div className="w-full md:w-1/2">
            <Image
            src="/assets/shared/tablet/image-best-gear.jpg"
            alt="earphone-img"
            width={540}
            height={320}
            className="w-full h-full object-cover rounded-lg block md:hidden"
            />
            <Image
            src="/assets/shared/mobile/image-best-gear.jpg"
            alt="earphone-img"
            width={540}
            height={320}
            className="w-full h-full object-cover rounded-lg hidden md:block"
            />
      </div>
    </section>
  )
}

export default Footer2
