import { NextRequest, NextResponse } from 'next/server';
import { allowPublicFormRequest, getRequestIdentifier, isValidPhone } from "@/lib/public-form-security";
import { deliverLead } from "@/lib/lead-delivery";

// Use the configured Google Apps Script URL for all lead submissions
const GOOGLE_LEADS_SCRIPT_URL =
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  process.env.GOOGLE_LEADS_SCRIPT_URL ||
  '';

interface LeadData {
  name: string;
  email: string;
  whatsapp: string;
  timestamp: string;
  source?: string;
  tripType?: string;
  destination?: string;
  travelMonth?: string;
  travelers?: number;
}

export async function POST(request: NextRequest) {
  try {
    if (!allowPublicFormRequest(getRequestIdentifier(request), 8)) {
      return NextResponse.json({ error: 'Too many submissions. Please wait a few minutes and try again.' }, { status: 429 });
    }
    const body = (await request.json()) as LeadData;
    const honeypot = (body as LeadData & { website?: string }).website;
    if (typeof honeypot === "string" && honeypot.trim()) {
      return NextResponse.json({ success: true, message: "Lead captured successfully" }, { status: 201 });
    }

    // Validate input
    if (!body.name || !body.whatsapp) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    if (!isValidPhone(body.whatsapp) || body.name.length > 100) {
      return NextResponse.json({ error: "Please provide a valid name and WhatsApp number." }, { status: 400 });
    }

    if (
      (body.destination !== undefined && typeof body.destination !== 'string') ||
      (body.travelMonth !== undefined && typeof body.travelMonth !== 'string') ||
      (body.travelers !== undefined &&
        (!Number.isInteger(body.travelers) || body.travelers < 1))
    ) {
      return NextResponse.json(
        { error: 'Invalid trip details' },
        { status: 400 }
      );
    }

    const source = body.source || 'lead-capture-popup';
    const received = await deliverLead(
      GOOGLE_LEADS_SCRIPT_URL,
      {
        action: 'addLead',
        data: {
          name: body.name,
          email: body.email,
          whatsapp: body.whatsapp,
          timestamp: body.timestamp,
          source,
          tripType: body.tripType || '',
          destination: body.destination || '',
          travelMonth: body.travelMonth || '',
          travelers: body.travelers || '',
        },
      },
      {
        name: body.name,
        phone: body.whatsapp,
        email: body.email || undefined,
        route: body.destination || undefined,
        adultsCount: body.travelers,
        source,
        details: { tripType: body.tripType, travelMonth: body.travelMonth },
      },
    );
    if (!received) throw new Error('Lead could not be stored');

    return NextResponse.json(
      {
        success: true,
        message: 'Lead captured successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing lead:', error);

    return NextResponse.json(
      {
        error: 'Failed to process lead',
        details: 'Please try again later.',
      },
      { status: 500 }
    );
  }
}
