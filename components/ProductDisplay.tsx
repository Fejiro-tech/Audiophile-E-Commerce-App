import Image from "next/image";
import React from "react";

const ProductDisplay = () => {

  const products = [
    {
      name: "HEADPHONES",
      img: "/assets/shared/desktop/image-category-thumbnail-headphones.png",
    },
    {
      name: "SPEAKERS",
      img: "/assets/shared/desktop/image-category-thumbnail-speakers.png",
    },
    {
      name: "EARPHONES",
      img: "/assets/shared/desktop/image-category-thumbnail-earphones.png",
    },
  ];

  return (
    <div className="bg-white flex justify-center items-center p-10">

      <div className="flex flex-wrap justify-center gap-8 ">
        {products.map((product) => (
            
          <div
            key={product.name}
            className="relative flex flex-col items-center justify-end w-[350px] h-[300px]"
          >

            <Image
              src={product.img}
              alt={product.name}
              width={200}
              height={200}
              className="z-20 mb-[100px]"
            />
    
            <div className="absolute bottom-0 h-[200px] w-full bg-[#F1F1F1] rounded-lg flex flex-col justify-center items-center z-10">
              <p className="font-bold text-lg pt-10">{product.name}</p>
              <button className="flex items-center gap-2 py-3 px-6 rounded text-gray-600 text-sm cursor-pointer hover:text-[#D87D4A]">
                SHOP
                <Image
                  src="/assets/shared/desktop/icon-arrow-right.svg"
                  alt="arrow"
                  width={8}
                  height={4}
                />
              </button>
            </div>

           
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDisplay;
