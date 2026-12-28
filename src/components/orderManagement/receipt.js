import { buyer, paymentHold } from "./buyer.js";
import { isCourier, merchandiseBalance } from "./courier.js";

const escape = value => String(value ?? "—").replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const money = value => Number.isFinite(value)
  ? value.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " MMK" : "—";

export function receiptHtml(order) {
  const customer = buyer(order);
  const courier = isCourier(order);
  const balance = courier && merchandiseBalance(order);
  const delivery = order.delivery ?? {};
  const items = (order.products ?? []).map(item => {
    const price = item.unitPrice * (item.isDiscounted ? 1 - item.discountPercentage / 100 : 1);
    return [item.name ?? item.productCode, item.quantity, price * item.quantity];
  });
  const consistent = Math.abs(items.reduce((sum, line) => sum + line[2], 0) - order.subTotal) < 0.01;
  const row = (name, value) => '<tr><td colspan="2">' + escape(name) + '</td><td>' + money(value) + '</td></tr>';
  const body = items.map(([name, count, amount]) => '<tr><td>' + escape(name) + '</td><td>' +
    escape(count) + '</td><td>' + (consistent ? money(amount) : "—") + '</td></tr>').join("");
  const cancelled = ["cancelled", "failed"].includes(order.status);
  const verified = !paymentHold(order) && order.paymentMethod === "k-pay" && order.kbz_trade_status === "PAY_SUCCESS" &&
    balance?.paid === order.finalAmount && order.finalAmount > 0;
  const note = cancelled ? "အော်ဒါ ပယ်ဖျက်ပြီး။ ငွေမကောက်ပါနှင့်။"
    : verified ? "KBZPay ဖြင့် ပစ္စည်းဖိုး ပေးပြီးပါပြီ။ ထပ်မကောက်ပါနှင့်။"
      : order.paymentMethod === "k-pay" ? "KBZPay ငွေဝင်ကြောင်း စစ်ဆေးရန်။ ငွေထပ်မကောက်ပါနှင့်။"
        : "အိမ်အရောက် ငွေချေ";
  const charges = courier ? "" : row("Delivery including surcharge", delivery.calculatedDeliveryFee) +
    (delivery.additionalWeightCharge > 0 ? row("Included weight surcharge", delivery.additionalWeightCharge) : "");
  return `<!doctype html><html lang="my"><meta charset="utf-8"><title>Komin-DIY Store</title>
    <style>body{font:15px/1.9 Arial,"Myanmar Text",sans-serif;margin:30px auto;max-width:680px;padding:0 14px}
    h2{margin:0}table{border-collapse:collapse;width:100%}td,th{padding:7px;border-bottom:1px solid #bbb}
    td:first-child,th:first-child{text-align:left;overflow-wrap:anywhere}td,th{text-align:right}
    tr{break-inside:avoid}tfoot{font-weight:bold}p{overflow-wrap:anywhere}</style>
    <h2>Komin-DIY Store</h2><p>Order #${escape(order._id)} · ${escape(order.status)} · ${escape(order.paymentMethod)}<br>
    ${customer.guest ? "Guest · " : ""}${escape(customer.name)} · ${escape(customer.phone)}<br>${escape(order.address)}
    ${courier ? escape([delivery.township, delivery.city].filter(Boolean).join(", ")) : ""}</p>
    <table><thead><tr><th>ပစ္စည်း</th><th>အရေအတွက်</th><th>တန်ဖိုး</th></tr></thead>
    <tbody>${body}${row("ပစ္စည်းဖိုး", order.subTotal)}${charges}
    ${order.tax > 0 ? row("Tax", order.tax) : ""}${order.discount > 0 ? row("Discount", -order.discount) : ""}</tbody>
    <tfoot>${row(courier ? "ပစ္စည်းဖိုး စုစုပေါင်း" : "စုစုပေါင်း", order.finalAmount)}
    ${courier ? row("ဆိုင်သို့ ပေးပြီးငွေ", balance?.paid) + row("ပစ္စည်းဖိုး ကျန်ငွေ", balance?.due) : ""}</tfoot></table>
    ${courier ? "<p>" + note + "</p>" : ""}
    ${courier && !cancelled ? "<strong>ပို့ခနှင့် ဝန်ပိုကြေးရှိပါက ပစ္စည်းရောက်ချိန်တွင် ပို့ဆောင်သူထံ တိုက်ရိုက်ပေးရန်။</strong>" : ""}
    </html>`;
}

export function printReceipt(order) {
  const preview = window.open("", "_blank");
  if (!preview) {
    window.alert("Allow pop-ups to preview this receipt.");
    return;
  }
  preview.opener = null;
  preview.document.write(receiptHtml(order));
  preview.document.close();
  preview.document.fonts.ready.then(() => {
    if (!preview.closed) preview.print();
  });
}
