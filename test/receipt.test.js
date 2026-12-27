import { test } from "node:test";
import assert from "node:assert/strict";
import { receiptHtml } from "../src/components/orderManagement/receipt.js";

const order = { _id: "DEMO-95", status: "confirmed", paymentMethod: "k-pay",
  deliveryPaymentType: "pay_to_courier", delivery: { city: "Yangon", township: "Test" },
  products: [{ name: "<test> & LED", unitPrice: 900, quantity: 7 }],
  finalAmount: 6300, subTotal: 6300, paidAmount: 6300, kbz_trade_status: "PAY_SUCCESS" };

test("paid courier receipt shows the saved amount and no delivery line", () => {
  const html = receiptHtml(order);
  assert.match(html, /6,300 MMK/);
  assert.match(html, /ထပ်မကောက်ပါနှင့်/);
  assert.match(html, /&lt;test&gt; &amp; LED/);
  assert.doesNotMatch(html, /<test>|Delivery including surcharge/);
});

test("COD is outstanding until collection, cancellation requests no payment", () => {
  const cod = { ...order, paymentMethod: "cash-on-delivery", paidAmount: 0 };
  assert.match(receiptHtml(cod), /ပစ္စည်းဖိုး ကျန်ငွေ<\/td><td>6,300 MMK/);
  assert.match(receiptHtml({ ...cod, status: "cancelled" }), /ငွေမကောက်ပါနှင့်/);
  assert.match(receiptHtml({ ...cod, status: "success", paidAmount: 6300 }), /ကျန်ငွေ<\/td><td>0 MMK/);
});

test("historical delivery is inclusive and legacy paidAmount is not proof of payment", () => {
  const html = receiptHtml({ ...order, deliveryPaymentType: undefined, finalAmount: 54000, subTotal: 50000,
    delivery: { calculatedDeliveryFee: 4000, additionalWeightCharge: 1000 } });
  assert.match(html, /54,000 MMK/);
  assert.match(html, /4,000 MMK/);
  assert.doesNotMatch(html, /ဆိုင်သို့ ပေးပြီးငွေ|ထပ်မကောက်ပါနှင့်/);
});
