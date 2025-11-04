
import Hero from "@/components/Hero";
import ProductDisplay from "@/components/ProductDisplay";
import Zx9Speaker from "@/components/sections/Zx9Speaker";
import Image from "next/image";

export default function Home() {
  return (
    
    <div className="bg-white min-h-screen">
      <Hero />
      <ProductDisplay />
      <Zx9Speaker />
      
    </div>
  
  );
}
