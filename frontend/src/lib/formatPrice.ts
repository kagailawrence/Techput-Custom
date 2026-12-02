export function formatPrice(amount: number): string {
  const value = Number.isFinite(amount) ? amount : 0;
  return `KSh ${value.toLocaleString("en-KE", {
    maximumFractionDigits: 2,
  })}`;
}
