"use client"

import React, { useState } from "react"
import Image from "next/image"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import ThankYouModal from "../../components/modals/ThankYouModal"

const Checkout = () => {
  const cartItems = useQuery(api.cart.getCart) || []
  const clearCart = useMutation(api.cart.clearCart)
  
  const [paymentMethod, setPaymentMethod] = useState("e-Money")
  const [showThankYou, setShowThankYou] = useState(false)
  const [orderSnapshot, setOrderSnapshot] = useState<typeof cartItems>([])
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    zipCode: "",
    city: "",
    country: "",
  })

  // Checkout totals
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const vat = Math.round(total * 0.2) // 20% VAT
  const shipping = 50
  const grandTotal = total + shipping + vat

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all billing details")
      return
    }
    if (!formData.address || !formData.city || !formData.country) {
      alert("Please fill in all shipping details")
      return
    }
    if (cartItems.length === 0) {
      alert("Your cart is empty")
      return
    }

    try {
      // Take a snapshot of the cart before clearing
      setOrderSnapshot(cartItems)

      // Show Thank You modal
      setShowThankYou(true)

      // Optionally log order details
      console.log("Order placed:", {
        customer: formData,
        items: cartItems,
        total: grandTotal,
        paymentMethod,
      })

      // Clear the cart AFTER snapshotting and showing modal
      await clearCart()
      
    } catch (error) {
      console.error("Error processing order:", error)
      alert("Failed to process order. Please try again.")
    }
  }

  // Loading state
  if (cartItems === undefined) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#FAFAFA]">
        <div className="w-12 h-12 border-4 border-[#D87D4A] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  // Empty cart state
  if (cartItems.length === 0 && !showThankYou) {
    return (
      <section className="min-h-screen bg-[#FAFAFA] py-16 px-6 flex justify-center items-center">
        <div className="bg-white rounded-lg shadow-md p-12 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-6">Add some items to your cart to checkout</p>
          <a href="/" className="bg-[#D87D4A] text-white px-8 py-3 rounded uppercase font-medium hover:bg-[#fbaf85] transition inline-block">
            Continue Shopping
          </a>
        </div>
      </section>
    )
  }

  // Compute modal totals from snapshot
  const modalTotal = orderSnapshot.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const modalVAT = Math.round(modalTotal * 0.2)
  const modalShipping = 50
  const modalGrandTotal = modalTotal + modalVAT + modalShipping

  return (
    <>
      {showThankYou && orderSnapshot.length > 0 && (
        <ThankYouModal 
          orderTotal={modalGrandTotal} 
          items={orderSnapshot}
          email={formData.email}
        />
      )}

      <section className="min-h-screen bg-[#FAFAFA] py-16 px-6 md:px-0 flex justify-center">
        <form onSubmit={handleSubmit} className="max-w-[1110px] w-full flex flex-col lg:flex-row gap-10">
          {/* Left — Checkout Form */}
          <div className="bg-white rounded-lg shadow-md p-8 flex-1">
            <h2 className="text-2xl font-bold uppercase mb-8 tracking-wider">Checkout</h2>

            {/* Billing Details */}
            <div className="mb-8">
              <h3 className="text-[#D87D4A] uppercase tracking-wide font-bold text-sm mb-4">Billing Details</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Alexei Ward" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="alexei@mail.com" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 202-555-0136" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="mb-8">
              <h3 className="text-[#D87D4A] uppercase tracking-wide font-bold text-sm mb-4">Shipping Info</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Address *</label>
                  <input 
                    type="text" 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="1137 Williams Avenue" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ZIP Code *</label>
                  <input 
                    type="text" 
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="10001" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">City *</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="New York" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Country *</label>
                  <input 
                    type="text" 
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="United States" 
                    required
                    className="w-full border rounded-lg px-4 py-3 focus:ring-[#D87D4A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="mb-6">
              <h3 className="text-[#D87D4A] uppercase tracking-wide font-bold text-sm mb-4">Payment Details</h3>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <p className="text-sm font-semibold">Payment Method</p>
                <div className="flex flex-col gap-3">
                  {["e-Money", "Cash on Delivery"].map((method) => (
                    <label key={method} className="flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer hover:border-[#D87D4A] transition">
                      <input
                        type="radio"
                        name="payment"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#D87D4A]"
                      />
                      <span className="text-sm font-medium">{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — Summary */}
          <div className="bg-white rounded-lg shadow-md p-8 h-fit lg:min-w-[350px]">
            <h3 className="text-lg font-bold uppercase mb-6">Summary</h3>

            <div className="flex flex-col gap-4 mb-8 max-h-[300px] overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item._id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="rounded-md"
                    />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-gray-500">$ {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 font-bold">x{item.quantity}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-sm mb-8">
              <div className="flex justify-between">
                <p className="text-gray-500 uppercase">Total</p>
                <p className="font-bold">$ {total.toLocaleString()}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-gray-500 uppercase">Shipping</p>
                <p className="font-bold">$ {shipping}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-gray-500 uppercase">VAT (included)</p>
                <p className="font-bold">$ {vat.toLocaleString()}</p>
              </div>
              <div className="flex justify-between pt-4 border-t">
                <p className="text-gray-500 uppercase">Grand Total</p>
                <p className="font-bold text-[#D87D4A] text-lg">$ {grandTotal.toLocaleString()}</p>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#D87D4A] text-white uppercase font-semibold py-3 rounded-lg hover:bg-[#FBAF85] transition cursor-pointer"
            >
              Continue & Pay
            </button>
          </div>
        </form>
      </section>
    </>
  )
}

export default Checkout

