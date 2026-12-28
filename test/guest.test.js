import test from "node:test";
import assert from "node:assert/strict";
import { buyer, paymentHold } from "../src/components/orderManagement/buyer.js";
import { receiptHtml } from "../src/components/orderManagement/receipt.js";
const order = { buyerType: "guest", recipient: { name: "<Joe>", phoneNumber: "09000001234" },
  address: "1 Road", paymentMethod: "k-pay", deliveryPaymentType: "pay_to_courier",
  status: "confirmed", paidAmount: 1000, finalAmount: 1000, subTotal: 1000, kbz_trade_status: "PAY_SUCCESS" };
test("guest list masks phone and receipt uses escaped delivery contact", () => {
  assert.equal(buyer(order).preview, "••••1234");
  assert.match(receiptHtml(order), /Guest · &lt;Joe&gt; · 09000001234/);
  assert.equal(buyer({ platform: "pos" }).label, "POS");
  assert.equal(buyer({ userId: { userName: "Old" } }).name, "Old");
});
test("a disputed payment cannot be treated as verified", () => {
  assert.equal(paymentHold(order), false);
  for (const changes of [{ paidAmount: 0 }, { paymentReview: true }, { kbz_trade_status: null }]) {
    assert.equal(paymentHold({ ...order, ...changes }), true);
    assert.doesNotMatch(receiptHtml({ ...order, ...changes }), /ပေးပြီးပါပြီ/);
  }
});
