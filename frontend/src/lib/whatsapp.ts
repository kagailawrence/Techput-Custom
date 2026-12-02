import { formatPrice } from "./formatPrice";

export const WHATSAPP_NUMBER = "254715380655";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppUrl(params: {
  title: string;
  price: number;
  quantity?: number;
  sku?: string;
}): string {
  const qty = params.quantity && params.quantity > 0 ? params.quantity : 1;
  const total = params.price * qty;
  const lines = [
    "Hello Techput Solutions LTD, I would like to order:",
    `• Product: ${params.title}`,
    ...(params.sku ? [`• SKU: ${params.sku}`] : []),
    `• Quantity: ${qty}`,
    `• Unit Price: ${formatPrice(params.price)}`,
    `• Total: ${formatPrice(total)}`,
  ];
  return getWhatsAppUrl(lines.join("\n"));
}

export function getCartWhatsAppUrl(
  items: { title: string; discountedPrice: number; quantity: number }[],
  totalPrice: number
): string {
  if (!items.length) {
    return getWhatsAppUrl(
      "Hello Techput Solutions LTD, I would like to place an order."
    );
  }
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.title} x${item.quantity} — ${formatPrice(
        item.discountedPrice * item.quantity
      )}`
  );
  const lines = [
    "Hello Techput Solutions LTD, I would like to place an order:",
    ...itemLines,
    "",
    `Total: ${formatPrice(totalPrice)}`,
  ];
  return getWhatsAppUrl(lines.join("\n"));
}
