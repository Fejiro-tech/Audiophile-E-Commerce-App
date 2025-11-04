"use client"

import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Footer2 from './Footer2'
import ProductDisplay from './ProductDisplay'
import ProductSuggestions from './ProductSuggestions'
import { useAppContext } from "@/context/AppContext"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"

const ViewProductDetail = () => {
    const { activeProduct } = useAppContext()
    const [loading, setLoading] = useState(true)
    const [quantity, setQuantity] = useState(1)
    const [addingToCart, setAddingToCart] = useState(false)

    const addToCart = useMutation(api.cart.addToCart)

    useEffect(() => {
        if (activeProduct) {
            setLoading(false)
        }
    }, [activeProduct])

    const handleAddToCart = async () => {
        if (!activeProduct) return
        
        setAddingToCart(true)
        try {
            await addToCart({
                name: activeProduct.name,
                price: activeProduct.price,
                image: activeProduct.image.mobile,
                quantity: quantity,
            })
            // Reset quantity after adding
            setQuantity(1)
            alert(`Added ${quantity} ${activeProduct.name} to cart!`)
        } catch (error) {
            console.error("Error adding to cart:", error)
            alert("Failed to add to cart. Please try again.")
        } finally {
            setAddingToCart(false)
        }
    }

    const incrementQuantity = () => setQuantity(prev => prev + 1)
    const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1))

    if (loading || !activeProduct) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-white">
                <div className="w-12 h-12 border-4 border-[#D87D4A] border-t-transparent rounded-full animate-spin"></div>
            </div>
        )
    }

    return (
        <section className='bg-white w-full min-h-screen p-20 flex flex-col gap-20 justify-center items'>
            <div className='w-full max-w-[1110px] mx-auto gap-20 flex flex-col md:flex-row'>
                <div className="max-w-[555px]">
                    <Image
                        src={activeProduct.image.mobile}
                        alt="product-img"
                        width={540}
                        height={320}
                        className="w-full h-full object-cover rounded block md:hidden"
                    />

                    <Image
                        src={activeProduct.image.desktop}
                        alt="product-img"
                        width={540}
                        height={320}
                        className="w-full h-full object-cover rounded hidden md:block"
                    />
                </div>

                <div className="max-w-[555px] flex flex-col justify-center">
                    <div className="flex flex-col items-center md:items-start justify-center text-center md:text-left">
                        <h2 className="tracking-wider uppercase text-sm mb-2 text-[#D87D4A]">
                            NEW PRODUCT
                        </h2>
                        <h2 className='text-2xl md:text-3xl font-bold tracking-wide mb-4 max-w-full md:max-w-[400px] text-balance'>
                            {activeProduct.name}
                        </h2>
                        <p className="text-sm md:text-base max-w-[500px] mb-6 text-[#948f8f]">
                            {activeProduct.description}
                        </p>
                        <p className='font-bold text-lg'>$ {activeProduct.price.toLocaleString()}</p>

                        <div className='flex gap-4 mt-6'>
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-4 bg-[#F1F1F1] px-4 py-3">
                                <button 
                                    onClick={decrementQuantity}
                                    className="text-gray-500 hover:text-[#D87D4A] font-bold px-2 transition"
                                >
                                    -
                                </button>
                                <span className="font-bold w-4 text-center">{quantity}</span>
                                <button 
                                    onClick={incrementQuantity}
                                    className="text-gray-500 hover:text-[#D87D4A] font-bold px-2 transition"
                                >
                                    +
                                </button>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={handleAddToCart}
                                disabled={addingToCart}
                                className='bg-[#D87D4A] py-3 px-8 uppercase font-medium text-sm tracking-wider text-white hover:bg-[#fbaf85] transition disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {addingToCart ? 'Adding...' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <section>
                <div className='w-full max-w-[1110px] mx-auto'>
                    <h2 className='text-2xl md:text-3xl font-bold tracking-wide mb-6 max-w-full md:max-w-[400px] text-balance'>FEATURES</h2>
                    <p className="text-sm md:text-base mb-6 text-[#7a7676]">
                        {activeProduct.features}
                    </p>
                </div>
            </section>

            {/* In The Box Section */}
            <section>
                <div className='w-full max-w-[1110px] mx-auto flex flex-col md:flex-row md:gap-100'>
                    <h2 className='text-2xl md:text-3xl font-bold tracking-wide mb-6 max-w-full md:max-w-[400px] text-balance'>IN THIS BOX</h2>

                    <div className='flex flex-col gap-4'>
                        <div className='flex gap-6 text-xl'>
                            <p className='text-[#D87D4A] font-bold'>1x</p>
                            <p className='text-[#7a7676]'>Headphone Unit</p>
                        </div>
                        <div className='flex gap-6 text-xl'>
                            <p className='text-[#D87D4A] font-bold'>2x</p>
                            <p className='text-[#7a7676]'>Replacement Earcups</p>
                        </div>
                        <div className='flex gap-6 text-xl'>
                            <p className='text-[#D87D4A] font-bold'>1x</p>
                            <p className='text-[#7a7676]'>User Manual</p>
                        </div>
                        <div className='flex gap-6 text-xl'>
                            <p className='text-[#D87D4A] font-bold'>1x</p>
                            <p className='text-[#7a7676]'>3.5mm Audio Cable</p>
                        </div>
                        <div className='flex gap-6 text-xl'>
                            <p className='text-[#D87D4A] font-bold'>1x</p>
                            <p className='text-[#7a7676]'>Travel Bag</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <div className="w-full max-w-[1110px] mx-auto flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/2 flex flex-col gap-6 h-[600px]">
                    <div className="flex-1 overflow-hidden rounded">
                        <Image
                            src="/assets/shared/tablet/image-best-gear.jpg"
                            alt="gallery-img"
                            width={540}
                            height={300}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1 overflow-hidden rounded">
                        <Image
                            src="/assets/product-xx99-mark-two-headphones/tablet/image-gallery-2.jpg"
                            alt="gallery-img"
                            width={540}
                            height={300}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <div className="w-full md:w-1/2 overflow-hidden rounded h-[600px]">
                    <Image
                        src="/assets/product-xx99-mark-two-headphones/tablet/image-gallery-3.jpg"
                        alt="gallery-img"
                        width={540}
                        height={600}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <ProductSuggestions />
            <ProductDisplay />
            <Footer2 />
        </section>
    )
}

export default ViewProductDetail