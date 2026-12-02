import React, { useState } from "react";
import Image from "next/image";

export type PaymentMethodId = "mpesa" | "cash";

const PaymentMethod = ({
  selectedPayment,
  onChange,
}: {
  selectedPayment: PaymentMethodId;
  onChange: (id: PaymentMethodId) => void;
}) => {
  const [mpesaPhone, setMpesaPhone] = useState("");

  return (
    <div className="bg-white shadow-1 rounded-[10px] mt-7.5">
      <div className="border-b border-gray-3 py-5 px-4 sm:px-8.5">
        <h3 className="font-medium text-xl text-dark">Payment Method</h3>
      </div>

      <div className="p-4 sm:p-8.5">
        <div className="flex flex-col gap-3">
          {/* M-Pesa */}
          <label
            htmlFor="mpesa"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="radio"
                name="paymentMethod"
                id="mpesa"
                checked={selectedPayment === "mpesa"}
                className="sr-only"
                onChange={() => onChange("mpesa")}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  selectedPayment === "mpesa"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>

            <div
              className={`w-full rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent ${
                selectedPayment === "mpesa"
                  ? "border-transparent bg-gray-2"
                  : "border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center">
                  <span className="inline-flex items-center justify-center rounded bg-[#43B02A] px-2 py-0.5 text-xs font-bold text-white mr-3">
                    M-PESA
                  </span>
                  <div className="border-l border-gray-4 pl-3">
                    <p className="font-medium text-dark">Lipa na M-Pesa (STK Push / Till)</p>
                  </div>
                </div>
              </div>
            </div>
          </label>

          {selectedPayment === "mpesa" && (
            <div className="ml-8 rounded-md bg-gray-1 border border-gray-3 p-4">
              <label htmlFor="mpesaPhone" className="block text-sm font-medium text-dark mb-2">
                M-Pesa Phone Number
              </label>
              <input
                id="mpesaPhone"
                type="tel"
                value={mpesaPhone}
                onChange={(e) => setMpesaPhone(e.target.value)}
                placeholder="0715 380 655 or +254 7XX XXX XXX"
                className="rounded-md border border-gray-3 bg-white placeholder:text-dark-5 w-full py-2 px-4 outline-hidden focus:border-blue"
              />
            </div>
          )}

          {/* Cash on Delivery */}
          <label
            htmlFor="cash"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="radio"
                name="paymentMethod"
                id="cash"
                checked={selectedPayment === "cash"}
                className="sr-only"
                onChange={() => onChange("cash")}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  selectedPayment === "cash"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>

            <div
              className={`w-full rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent ${
                selectedPayment === "cash"
                  ? "border-transparent bg-gray-2"
                  : "border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center">
                <div className="pr-2.5">
                  <Image src="/images/checkout/cash.svg" alt="cash" width={21} height={21} />
                </div>

                <div className="border-l border-gray-4 pl-2.5">
                  <p className="font-medium text-dark">Cash / M-Pesa on Delivery (Nairobi)</p>
                </div>
              </div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;
