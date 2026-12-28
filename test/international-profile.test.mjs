import test from "node:test";
import assert from "node:assert/strict";
import { equipment } from "../src/lib/charter/profile-equipment.mjs";
import { feeAmount, depositText, feeLabel } from "../src/lib/charter/profile-terms.mjs";

test("Technical equipment preserves tank capacity and engine model", () => {
  assert.equal(equipment("Топливо 400 л","ua"),"Пальне 400 L");
  assert.equal(equipment("Двигатель Yanmar 40 HP","de"),"Motor Yanmar 40 HP");
  assert.equal(equipment("Пресная вода 800 л","fr"),"Eau douce 800 L");
  assert.equal(equipment("носовое подруливающее устройство","en"),"Bow thruster");
});
test("Charges retain billing units and unknown conditions stay explicit", () => {
  assert.equal(feeAmount("30 € с человека за ночь","fr"),"30 € par personne et par nuit");
  assert.equal(feeAmount("per week started 500 €","en"),"500 € per week started");
  assert.equal(depositText({deposit:"Уточняется"},"de"),"Nach Rücksprache");
  assert.equal(feeLabel("Skipper + meals payable at base","ua"),"Skipper + meals payable at base");
});
