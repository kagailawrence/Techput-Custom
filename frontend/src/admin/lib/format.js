export function formatCurrency(amount, currency = 'KES') {
  const num = Number(amount || 0);
  return `${currency} ${num.toLocaleString('en-KE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const ORDER_STATUS_BADGE = {
  delivered: { bg: 'success', label: 'Delivered' },
  shipped: { bg: 'info', label: 'Shipped' },
  processing: { bg: 'primary', label: 'Processing' },
  pending: { bg: 'warning', label: 'Pending' },
  cancelled: { bg: 'danger', label: 'Cancelled' },
};

export const PAYMENT_STATUS_BADGE = {
  paid: { bg: 'success', label: 'Paid' },
  pending: { bg: 'warning', label: 'Pending' },
  refunded: { bg: 'secondary', label: 'Refunded' },
};
