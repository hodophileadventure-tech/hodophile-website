import { NextRequest, NextResponse } from "next/server";
import { allowPublicFormRequest, getRequestIdentifier, isValidPhone } from "@/lib/public-form-security";
import { deliverLead } from "@/lib/lead-delivery";

const GOOGLE_SHEET_URL =
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbyqv313jBDuzZbpCsKtvERXOASPawy9zGr8ZSFdf8a0l1-xPDUBa21g9ruJLH-gDkJv9w/exec";

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  country?: string;
}

export async function POST(request: NextRequest) {
  try {
    if (!allowPublicFormRequest(getRequestIdentifier(request), 5)) {
      return NextResponse.json({ error: "Too many submissions. Please wait a few minutes and try again." }, { status: 429 });
    }
    const data = (await request.json()) as ContactFormData;
    if (("website" in (data as ContactFormData & { website?: string })) &&
        String((data as ContactFormData & { website?: string }).website ?? "").trim()) {
      return NextResponse.json({ success: true, message: "Form submitted successfully" }, { status: 200 });
    }

    // Validate data
    if (!data.name || !data.email || !data.phone || !data.message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    if (!isValidPhone(data.phone) || data.name.length > 100 || data.message.length > 3000) {
      return NextResponse.json({ error: "Please provide valid contact details." }, { status: 400 });
    }

    if (data.country !== undefined && (typeof data.country !== "string" || data.country.length > 60)) {
      return NextResponse.json({ error: "Please provide a valid country." }, { status: 400 });
    }
    // The country goes first in the message, so it shows wherever the inquiry is read.
    const country = data.country?.trim();
    const source = country ? "international-inquiry" : "contact-form";
    const message = country ? `Country: ${country}\n${data.message}` : data.message;

    // Transform contact form data to lead format for Google Apps Script
    // The contact form has a message field, so we'll store the phone as whatsapp
    const leadData = {
      action: "addLead",
      data: {
        name: data.name,
        email: data.email,
        whatsapp: data.phone,
        timestamp: new Date().toISOString(),
        source,
        ...(country ? { country } : {}),
        message, // Include message for reference
      },
    };

    const received = await deliverLead(GOOGLE_SHEET_URL, leadData, {
      name: data.name,
      phone: data.phone,
      email: data.email,
      message,
      source,
    });
    if (!received) {
      return NextResponse.json(
        { error: "We could not send your message. Please try again or contact us on WhatsApp." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Form submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
