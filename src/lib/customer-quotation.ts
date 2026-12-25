import type { QuotationBreakdown } from "@/lib/pricingEngine";
import type { PromotionSummary } from "@/lib/promotions/promotion-types";

/** The only quotation fields that may leave the server. Never add cost or markup here. */
export interface CustomerQuotation {
  totalCost: number;
  perPersonCost: number;
  hasAccommodation: boolean;
  promotion?: PromotionSummary;
  details: Omit<QuotationBreakdown["details"], "jeepAddonsDetails">;
}

export function toCustomerQuotation(quotation: QuotationBreakdown): CustomerQuotation {
  const { route, vehicle, hotel, roomType, accommodationType, numberOfRooms, numberOfGuests } = quotation.details;
  return {
    totalCost: quotation.totalCost,
    perPersonCost: quotation.perPersonCost,
    hasAccommodation: quotation.hotelCost > 0,
    ...(quotation.promotion ? { promotion: quotation.promotion } : {}),
    details: { route, vehicle, hotel, roomType, accommodationType, numberOfRooms, numberOfGuests },
  };
}
