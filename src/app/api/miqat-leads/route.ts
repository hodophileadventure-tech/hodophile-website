import { NextRequest, NextResponse } from "next/server";
import { allowPublicFormRequest, getRequestIdentifier, isValidPhone } from "@/lib/public-form-security";
import { deliverLead } from "@/lib/lead-delivery";

const GOOGLE_MIQAT_LEADS_SCRIPT_URL =
  process.env.GOOGLE_MIQAT_LEADS_SCRIPT_URL ||
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  process.env.GOOGLE_LEADS_SCRIPT_URL ||
  "";

export async function POST(request: NextRequest) {
  try {
    if (!allowPublicFormRequest(getRequestIdentifier(request), 5)) {
      return NextResponse.json({ error: "Too many submissions. Please wait a few minutes and try again." }, { status: 429 });
    }
    const body = await request.json();
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ success: true, message: "MIQAT lead submitted successfully" }, { status: 201 });
    }

    const requiredFields = ["name", "phone", "startDate", "endDate", "adults"];
    const missingFields = requiredFields.filter((field) => !body[field]);

    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(", ")}` },
        { status: 400 }
      );
    }
    if (!isValidPhone(body.phone) || String(body.name).length > 100) {
      return NextResponse.json({ error: "Please provide a valid name and phone number." }, { status: 400 });
    }

    const payload = {
      action: "addLead",
      data: {
        ...body,
        timestamp: new Date().toISOString(),
        source: "miqat-booking",
      },
    };

    const received = await deliverLead(GOOGLE_MIQAT_LEADS_SCRIPT_URL, payload, {
      name: String(body.name),
      phone: body.phone,
      adultsCount: Number(body.adults) || undefined,
      kidsCount: (Number(body.children) || 0) + (Number(body.infants) || 0),
      message: typeof body.message === "string" ? body.message.slice(0, 3000) : undefined,
      source: "miqat-booking",
      details: payload.data,
    });
    if (!received) {
      return NextResponse.json({ error: "Unable to submit the MIQAT request. Please try again or contact us on WhatsApp." }, { status: 502 });
    }

    return NextResponse.json({ success: true, message: "MIQAT lead submitted successfully" }, { status: 201 });
  } catch (error) {
    console.error("Error submitting MIQAT lead:", error);
    return NextResponse.json(
      { error: "Unable to submit the MIQAT request." },
      { status: 500 }
    );
  }
}
