export function buyer(order) {
  const guest = order?.buyerType === "guest";
  const name = guest ? order.recipient?.name : order?.userId?.userName;
  const phone = guest ? order.recipient?.phoneNumber : order?.userId?.phoneNumber;
  const label = guest ? "Guest" : order?.platform === "pos" ? "POS" : "Registered";
  return { guest, label, name: name || "—", phone: phone || "—",
    preview: guest && phone ? "••••" + phone.slice(-4) : "" };
}

export function paymentHold(order) {
  return order?.buyerType === "guest" && order.paymentMethod === "k-pay" &&
    (order.paymentReview || order.kbz_trade_status !== "PAY_SUCCESS" ||
      !(order.finalAmount > 0) || order.paidAmount !== order.finalAmount);
}
