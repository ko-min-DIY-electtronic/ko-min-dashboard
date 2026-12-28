import test from "node:test";
import assert from "node:assert/strict";
import { savePaymentSetting } from "../src/components/settings/savePaymentSetting.js";

for (const name of ["cod", "kpay"]) {
  test(name + " uses the existing toggle and reloads on failure or ambiguous response", async () => {
    let reads = 0;
    const reload = async () => { reads++; };
    const saved = { status: "success", data: { _id: name, value: false } };
    const api = { updateSwitch: async (id, value) => {
      assert.equal(id, name);
      assert.equal(value, false);
      return saved;
    } };
    assert.equal(await savePaymentSetting(api, name, false, reload), true);
    assert.equal(reads, 0);
    for (const updateSwitch of [
      async () => { throw Error("timeout"); },
      async () => ({ status: "error" }),
      async () => ({ ...saved, data: { _id: name, value: true } }),
    ]) assert.equal(await savePaymentSetting({ updateSwitch }, name, false, reload), false);
    assert.equal(reads, 3);
  });
}
