"use client";
import React, { useState, useEffect } from "react";
import ProductDisplay from "./ProductDisplay";
import Footer2 from "./Footer2";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import { usePathname, useRouter} from "next/navigation";

const ViewCategory = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [categoryData, setCategoryData] = useState<any>();
  const { fetchActiveCategory, activeCategory, fetchProduct } = useAppContext();
  const pathname = usePathname(); // "category/headphones"

  const router = useRouter()

  useEffect(() => {
    if (activeCategory) {
        return;
    }
    const category = pathname.split("/").pop();
    fetchActiveCategory(category);
  }, [activeCategory]);

  if (!activeCategory) {
    return <div>Loading...</div>;
  }

  function viewProduct(product: any) {
    fetchProduct(product);
    router.push(`/product/${product.name}`)
  }


  return (
    <section className="bg-white w-full min-h-screen p-20 flex flex-col gap-20 justify-center items-center">

      
      {activeCategory &&
        activeCategory.map((categoryItem: any, idx: number) => {
          return (
            <div className={`w-full max-w-[1110px] mx-auto gap-20 flex flex-col ${idx % 2 ? "flex-row-reverse" : "md:flex-row"}`}>
              <div className=" max-w-[555px]">
                <Image
                  src={categoryItem.categoryImage.mobile}
                  alt="earphone-img"
                  width={540}
                  height={320}
                  className="w-full h-full object-cover rounded block md:hidden"
                />

                <Image
                  src={categoryItem.categoryImage.desktop}
                  alt="earphone-img"
                  width={540}
                  height={320}
                  className="w-full h-full object-cover rounded hidden md:block"
                />
              </div>

              <div className="max-w-[555px] flex justify-center">
                <div className="flex flex-col items-center md:items-start justify-center text-center md:text-left">
                  <h2 className="tracking-wider uppercase text-sm mb-2 text-[#D87D4A]">
                    NEW PRODUCT
                  </h2>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-wide mb-4  max-w-full md:max-w-[400px] text-balance">
                    {categoryItem.name}
                  </h2>
                  <p className="text-sm md:text-base max-w-[500px] mb-6 text-[#948f8f]">
                    {categoryItem.description}
                  </p>
                  <div>
                    <button onClick={()=>{viewProduct(categoryItem)}} className="manrope.className bg-[#D87D4A] py-4 px-8 uppercase font-medium text-sm tracking-wider text-[#ffffff]">
                      SEE PRODUCT
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      <ProductDisplay />
      <Footer2 />
    </section>
  );
};

export default ViewCategory;
