import { NextRequest, NextResponse } from 'next/server';
import { allowPublicFormRequest, getRequestIdentifier, isValidPhone } from "@/lib/public-form-security";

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
    if (!body.name || !body.email || !body.whatsapp) {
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

    // Check if URL is configured
    if (!GOOGLE_LEADS_SCRIPT_URL) {
      console.error('Lead script URL is not configured on the server');
      return NextResponse.json(
        { error: 'Lead script URL is not configured on the server' },
        { status: 500 }
      );
    }

    // Send to Google Apps Script with proper format
    const response = await fetch(GOOGLE_LEADS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'addLead',
        data: {
          name: body.name,
          email: body.email,
          whatsapp: body.whatsapp,
          timestamp: body.timestamp,
          source: body.source || 'lead-capture-popup',
          tripType: body.tripType || '',
          destination: body.destination || '',
          travelMonth: body.travelMonth || '',
          travelers: body.travelers || '',
        },
      }),
    });

    const responseText = await response.text();
    if (!response.ok) {
      // Try to parse error details from Google Apps Script
      let errorDetails = responseText;
      try {
        const errorJson = JSON.parse(responseText);
        errorDetails = errorJson.error || errorJson.message || responseText;
      } catch {
        errorDetails = responseText || `HTTP ${response.status}`;
      }
      throw new Error(`Google Apps Script error: ${errorDetails}`);
    }

    // Parse the successful response (body already read as text)
    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { success: true, message: 'Lead processed' };
    }
    if (result && result.success === false) {
      throw new Error('Lead service rejected the submission');
    }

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
