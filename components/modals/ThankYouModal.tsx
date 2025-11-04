"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"

interface ThankYouModalProps {
  orderTotal: number
  items: Array<{
    _id: string
    name: string
    price: number
    quantity: number
    image: string
  }>
  email: string
}

const ThankYouModal: React.FC<ThankYouModalProps> = ({ orderTotal, items, email }) => {
  const firstItem = items && items.length > 0 ? items[0] : null
  const remainingCount = items && items.length > 1 ? items.length - 1 : 0

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-40"></div>

      {/* Modal */}
      <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
        <div className="bg-white w-[90%] max-w-lg rounded-xl p-8 md:p-12 relative animate-fadeIn">

          {/* Checkmark Icon */}
          <div className="mb-6 flex justify-center">
            <Image
              src="/assets/checkout/icon-order-confirmation.svg"
              alt="Order Confirmed"
              width={64}
              height={64}
            />
          </div>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold uppercase mb-4 text-center">
            Thank you <br />for your order
          </h2>

          {/* Description */}
          <p className="text-gray-500 mb-6 text-center">
            You will receive an email confirmation at{" "}
            <span className="font-semibold text-black">{email}</span>
          </p>

          {/* Order Summary */}
          <div className="bg-[#F1F1F1] rounded-lg overflow-hidden mb-6">
            {firstItem ? (
              <>
                <div className="p-6">
                  {/* First Item */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-300">
                    <div className="flex items-center gap-4">
                      <Image
                        src={firstItem.image}
                        alt={firstItem.name}
                        width={50}
                        height={50}
                        className="rounded"
                      />
                      <div>
                        <p className="font-bold text-sm">{firstItem.name}</p>
                        <p className="text-gray-500 text-xs">$ {firstItem.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <p className="text-gray-500 font-bold text-sm">x{firstItem.quantity}</p>
                  </div>

                  {/* Other Items Count */}
                  {remainingCount > 0 && (
                    <div className="pt-4">
                      <p className="text-gray-500 text-xs text-center">
                        and {remainingCount} other item{remainingCount > 1 ? 's' : ''}
                      </p>
                    </div>
                  )}
                </div>

                {/* Grand Total */}
                <div className="bg-black text-white p-6 flex justify-between items-center">
                  <p className="text-gray-400 text-xs uppercase">Grand Total</p>
                  <p className="text-lg font-bold">$ {orderTotal.toLocaleString()}</p>
                </div>
              </>
            ) : (
              <p className="text-center py-6 text-gray-500">No items in your order</p>
            )}
          </div>

          {/* Back to Home Button */}
          <Link href="/" className="block">
            <button className="w-full bg-[#D87D4A] text-white py-3 px-6 uppercase font-medium tracking-wider rounded hover:bg-[#fbaf85] transition">
              Back to Home
            </button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  )
}

export default ThankYouModal
