import { NextRequest, NextResponse } from "next/server";
import { allowPublicFormRequest, getRequestIdentifier } from "@/lib/public-form-security";

const GOOGLE_APPS_SCRIPT_URL =
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  process.env.GOOGLE_LEADS_SCRIPT_URL ||
  "";

export async function POST(request: NextRequest) {
  try {
    if (!allowPublicFormRequest(getRequestIdentifier(request), 5)) {
      return NextResponse.redirect(new URL("/?newsletter=error", request.url));
    }
    const formData = await request.formData();
    const email = String(formData.get("email") ?? "").trim();
    const honeypot = String(formData.get("website") ?? "").trim();

    if (honeypot) {
      return NextResponse.redirect(new URL("/?newsletter=subscribed", request.url));
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.redirect(new URL("/?newsletter=invalid", request.url));
    }
    if (!GOOGLE_APPS_SCRIPT_URL) {
      console.error("Newsletter script URL is not configured");
      return NextResponse.redirect(new URL("/?newsletter=error", request.url));
    }

    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "addSubscriber",
        data: {
          email,
          timestamp: new Date().toISOString(),
          source: "footer-newsletter",
        },
      }),
    });

    if (!response.ok) {
      console.error("Newsletter submission failed:", response.status);
      return NextResponse.redirect(new URL("/?newsletter=error", request.url));
    }

    return NextResponse.redirect(new URL("/?newsletter=subscribed", request.url));
  } catch (error) {
    console.error("Newsletter API error:", error);
    return NextResponse.redirect(new URL("/?newsletter=error", request.url));
  }
}
