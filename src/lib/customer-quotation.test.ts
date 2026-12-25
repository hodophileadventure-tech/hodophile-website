import assert from "node:assert/strict";
import test from "node:test";

import type { QuotationBreakdown } from "./pricingEngine";
import { toCustomerQuotation } from "./customer-quotation";

test("customer quotations never expose costs or markup", () => {
  const quotation: QuotationBreakdown = {
    transportCost: 11_111,
    hotelCost: 22_222,
    breakfastCost: 33_333,
    jeepAddonsCost: 44_444,
    subtotal: 55_555,
    markupAmount: 66_666,
    totalCost: 150_000,
    perPersonCost: 75_000,
    details: {
      route: "Hunza",
      vehicle: "Prado",
      hotel: "Test Hotel",
      roomType: "Deluxe",
      numberOfRooms: 1,
      numberOfGuests: 2,
      jeepAddonsDetails: ["Mandatory jeep activity: 77777"],
    },
  };

  const customerQuotation = toCustomerQuotation(quotation);
  const serialized = JSON.stringify(customerQuotation);

  assert.equal(customerQuotation.totalCost, 150_000);
  assert.equal(customerQuotation.perPersonCost, 75_000);
  assert.equal(customerQuotation.hasAccommodation, true);
  assert.doesNotMatch(serialized, /markup|subtotal|transportCost|hotelCost|breakfastCost|jeepAddons/i);
  assert.doesNotMatch(serialized, /11111|22222|33333|44444|55555|66666|77777/);
});
