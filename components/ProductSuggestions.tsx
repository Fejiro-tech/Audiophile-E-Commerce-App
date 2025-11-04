import Image from 'next/image'
import React from 'react'

const ProductSuggestions = () => {
  return (
    
    <div className="w-full max-w-[1110px] mx-auto flex flex-col items-center gap-12 mt-20 mb-20">
  {/* HEADING */}
  <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-center">
    You May Also Like
  </h2>

  {/* PRODUCT GRID */}
  <div className="w-full flex flex-col md:flex-row gap-8 justify-between">
    {/* PRODUCT 1 */}
    <div className="flex flex-col items-center text-center gap-6 w-full md:w-1/3">
      <div className="w-full overflow-hidden rounded-lg">
        <Image
          src="/assets/shared/desktop/image-xx99-mark-two-headphones.jpg"
          alt="XX99 Mark II"
          width={350}
          height={320}
          className="w-full h-auto object-cover"
        />
      </div>
      <h3 className="text-lg font-bold uppercase tracking-wider">
        XX99 Mark II
      </h3>
      <button className="bg-[#D87D4A] text-white uppercase text-sm tracking-wider font-medium py-3 px-6">
        See Product
      </button>
    </div>

    {/* PRODUCT 2 */}
    <div className="flex flex-col items-center text-center gap-6 w-full md:w-1/3">
      <div className="w-full overflow-hidden rounded-lg">
        <Image
          src="/assets/shared/desktop/image-xx99-mark-one-headphones.jpg"
          alt="XX99 Mark I"
          width={350}
          height={320}
          className="w-full h-auto object-cover"
        />
      </div>
      <h3 className="text-lg font-bold uppercase tracking-wider">
        XX99 Mark I
      </h3>
      <button className="bg-[#D87D4A] text-white uppercase text-sm tracking-wider font-medium py-3 px-6">
        See Product
      </button>
    </div>

    {/* PRODUCT 3 */}
    <div className="flex flex-col items-center text-center gap-6 w-full md:w-1/3">
      <div className="w-full overflow-hidden rounded-lg">
        <Image
          src="/assets/shared/desktop/image-xx59-headphones.jpg"
          alt="XX59"
          width={350}
          height={320}
          className="w-full h-auto object-cover"
        />
      </div>
      <h3 className="text-lg font-bold uppercase tracking-wider">XX59</h3>
      <button className="bg-[#D87D4A] text-white uppercase text-sm tracking-wider font-medium py-3 px-6">
        See Product
      </button>
    </div>
  </div>
</div>

  )
}

export default ProductSuggestions