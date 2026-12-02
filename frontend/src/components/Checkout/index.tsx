"use client";
import React, { useState } from "react";
import Breadcrumb from "../Common/Breadcrumb";
import Login from "./Login";
import Shipping from "./Shipping";
import ShippingMethod, {
  SHIPPING_OPTIONS,
  ShippingMethodId,
} from "./ShippingMethod";
import PaymentMethod, { PaymentMethodId } from "./PaymentMethod";
import Coupon from "./Coupon";
import Billing from "./Billing";
import { AppDispatch, useAppSelector } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import {
  removeAllItemsFromCart,
  selectTotalPrice,
} from "@/redux/features/cart-slice";
import { formatPrice } from "@/lib/formatPrice";
import { getCartWhatsAppUrl } from "@/lib/whatsapp";

const Checkout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const cartSubtotal = useSelector(selectTotalPrice);
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethodId>("nairobi-cbd");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethodId>("mpesa");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<{
    id: string;
    total: number;
    customerName: string;
  } | null>(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingMethod) ||
    SHIPPING_OPTIONS[0];
  const grandTotal = cartSubtotal + selectedShipping.fee;

  const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    if (cartItems.length === 0) {
      setSubmitError("Your cart is empty. Add items before placing an order.");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      firstName: String(formData.get("firstName") || "").trim(),
      lastName: String(formData.get("lastName") || "").trim(),
      companyName: String(formData.get("companyName") || "").trim(),
      county: String(formData.get("county") || "Nairobi").trim(),
      address: String(formData.get("address") || "").trim(),
      addressTwo: String(formData.get("addressTwo") || "").trim(),
      town: String(formData.get("town") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
      shippingMethod: selectedShipping.id,
      shippingFee: selectedShipping.fee,
      paymentMethod,
      items: cartItems,
    };

    if (
      !payload.firstName ||
      !payload.lastName ||
      !payload.address ||
      !payload.town ||
      !payload.phone ||
      !payload.email
    ) {
      setSubmitError(
        "Please fill in all required billing and delivery fields (*)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to place order");
      }

      setPlacedOrder({
        id: json.order.id,
        total: json.order.total,
        customerName: json.order.customerName,
      });
      dispatch(removeAllItemsFromCart());
      form.reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Unable to place order."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb title={"Checkout"} pages={["checkout"]} />
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          {placedOrder && (
            <div className="mb-7.5 rounded-[10px] border border-green-300 bg-green-50 p-5 text-green-900">
              <h3 className="font-semibold text-lg mb-1">
                Order Placed Successfully — {placedOrder.id}
              </h3>
              <p className="text-sm">
                Thank you, {placedOrder.customerName}. Your order for{" "}
                <span className="font-medium">
                  {formatPrice(placedOrder.total)}
                </span>{" "}
                has been recorded and is now visible in the admin dashboard.
              </p>
            </div>
          )}

          <form onSubmit={handlePlaceOrder}>
            <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-11">
              {/* <!-- checkout left --> */}
              <div className="lg:max-w-[670px] w-full">
                {/* <!-- login box --> */}
                <Login />

                {/* <!-- billing details --> */}
                <Billing />

                {/* <!-- shipping address box --> */}
                <Shipping />

                {/* <!-- others note box --> */}
                <div className="bg-white shadow-1 rounded-[10px] p-4 sm:p-8.5 mt-7.5">
                  <div>
                    <label htmlFor="notes" className="block mb-2.5">
                      Order / Delivery Notes (optional)
                    </label>
                    <textarea
                      name="notes"
                      id="notes"
                      rows={5}
                      placeholder="e.g. Call on arrival, nearest landmark, or building floor."
                      className="rounded-md border border-gray-3 bg-gray-1 placeholder:text-dark-5 w-full p-5 outline-hidden duration-200 focus:border-transparent focus:shadow-input focus:ring-2 focus:ring-blue/20"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* // <!-- checkout right --> */}
              <div className="max-w-[455px] w-full">
                {/* <!-- order list box --> */}
                <div className="bg-white shadow-1 rounded-[10px]">
                  <div className="border-b border-gray-3 py-5 px-4 sm:px-8.5">
                    <h3 className="font-medium text-xl text-dark">
                      Your Order
                    </h3>
                  </div>

                  <div className="pt-2.5 pb-8.5 px-4 sm:px-8.5">
                    {/* <!-- title --> */}
                    <div className="flex items-center justify-between py-5 border-b border-gray-3">
                      <div>
                        <h4 className="font-medium text-dark">Product</h4>
                      </div>
                      <div>
                        <h4 className="font-medium text-dark text-right">
                          Subtotal
                        </h4>
                      </div>
                    </div>

                    {cartItems.length === 0 ? (
                      <div className="py-5 border-b border-gray-3 text-dark-4">
                        Your cart is currently empty.
                      </div>
                    ) : (
                      cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4 py-5 border-b border-gray-3"
                        >
                          <div>
                            <p className="text-dark">
                              {item.title}{" "}
                              <span className="text-dark-4">
                                × {item.quantity}
                              </span>
                            </p>
                          </div>
                          <div>
                            <p className="text-dark text-right shrink-0">
                              {formatPrice(item.discountedPrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))
                    )}

                    {/* <!-- shipping fee --> */}
                    <div className="flex items-center justify-between py-5 border-b border-gray-3">
                      <div>
                        <p className="text-dark">
                          Delivery ({selectedShipping.label})
                        </p>
                      </div>
                      <div>
                        <p className="text-dark text-right shrink-0">
                          {selectedShipping.fee === 0
                            ? "Free"
                            : formatPrice(selectedShipping.fee)}
                        </p>
                      </div>
                    </div>

                    {/* <!-- total --> */}
                    <div className="flex items-center justify-between pt-5">
                      <div>
                        <p className="font-medium text-lg text-dark">Total</p>
                      </div>
                      <div>
                        <p className="font-medium text-lg text-dark text-right">
                          {formatPrice(grandTotal)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <!-- coupon box --> */}
                <Coupon />

                {/* <!-- shipping box --> */}
                <ShippingMethod
                  selectedMethod={shippingMethod}
                  onChange={setShippingMethod}
                />

                {/* <!-- payment box --> */}
                <PaymentMethod
                  selectedPayment={paymentMethod}
                  onChange={setPaymentMethod}
                />

                {submitError && (
                  <div className="mt-5 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {submitError}
                  </div>
                )}

                {/* <!-- checkout button --> */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex justify-center font-medium text-white bg-blue py-3 px-6 rounded-md ease-out duration-200 hover:bg-blue-dark disabled:opacity-60 mt-7.5"
                >
                  {submitting
                    ? "Placing Order..."
                    : `Place Order (${formatPrice(grandTotal)})`}
                </button>

                <a
                  href={getCartWhatsAppUrl(cartItems, grandTotal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex justify-center font-medium text-white bg-[#25D366] py-3 px-6 rounded-md ease-out duration-200 hover:bg-[#1ebe5d] mt-3"
                >
                  Order via WhatsApp
                </a>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Checkout;
