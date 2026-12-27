export const isCourier = order => order?.deliveryPaymentType === "pay_to_courier";

export function merchandiseBalance(order) {
  const total = order.finalAmount;
  const paid = order.paidAmount;
  if (!Number.isFinite(total) || !Number.isFinite(paid) || paid < 0 || paid > total) return null;
  return {
    total, paid,
    due: ["cancelled", "failed"].includes(order.status) ? 0 : Math.round((total - paid) * 100) / 100,
  };
}
