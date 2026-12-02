import React from "react";
import { formatPrice } from "@/lib/formatPrice";

export const SHIPPING_OPTIONS = [
  {
    id: "nairobi-cbd",
    label: "Nairobi CBD Free Delivery / Shop Pickup",
    subtitle: "Same-day within Nairobi CBD",
    fee: 0,
  },
  {
    id: "nairobi-rider",
    label: "Nairobi & Environs Rider Delivery",
    subtitle: "Same-day delivery (Westlands, Kilimani, Karen, Kiambu, etc.)",
    fee: 300,
  },
  {
    id: "upcountry-courier",
    label: "Upcountry Courier (G4S / Wells Fargo / Fargo)",
    subtitle: "Next-day parcel delivery across Kenya",
    fee: 500,
  },
] as const;

export type ShippingMethodId = (typeof SHIPPING_OPTIONS)[number]["id"];

const ShippingMethod = ({
  selectedMethod,
  onChange,
}: {
  selectedMethod: ShippingMethodId;
  onChange: (id: ShippingMethodId) => void;
}) => {
  return (
    <div className="bg-white shadow-1 rounded-[10px] mt-7.5">
      <div className="border-b border-gray-3 py-5 px-4 sm:px-8.5">
        <h3 className="font-medium text-xl text-dark">Delivery Method (Kenya)</h3>
      </div>

      <div className="p-4 sm:p-8.5">
        <div className="flex flex-col gap-4">
          {SHIPPING_OPTIONS.map((opt) => {
            const active = selectedMethod === opt.id;
            return (
              <label
                key={opt.id}
                htmlFor={opt.id}
                className="flex cursor-pointer select-none items-center gap-3.5"
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="shippingMethod"
                    id={opt.id}
                    checked={active}
                    className="sr-only"
                    onChange={() => onChange(opt.id)}
                  />
                  <div
                    className={`flex h-4 w-4 items-center justify-center rounded-full ${
                      active ? "border-4 border-blue" : "border border-gray-4"
                    }`}
                  ></div>
                </div>

                <div
                  className={`w-full rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent ${
                    active
                      ? "border-blue bg-gray-1"
                      : "border-gray-3"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-dark">{opt.label}</p>
                      <p className="text-custom-xs text-dark-4">{opt.subtitle}</p>
                    </div>
                    <p className="font-semibold text-dark shrink-0">
                      {opt.fee === 0 ? "Free" : formatPrice(opt.fee)}
                    </p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ShippingMethod;
