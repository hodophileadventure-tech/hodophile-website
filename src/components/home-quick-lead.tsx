"use client";

import { useState } from "react";

import { trackEvent } from "@/lib/analytics";

export function HomeQuickLeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    destination: "",
    travelMonth: "",
    travelers: "2",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof typeof formData, string>> = {};

    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!formData.whatsapp.trim()) nextErrors.whatsapp = "WhatsApp number is required";
    else if (!/^\d{10,}$/.test(formData.whatsapp.replace(/\D/g, ""))) nextErrors.whatsapp = "Enter a valid number";
    if (!formData.destination) nextErrors.destination = "Choose a destination";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp,
          timestamp: new Date().toISOString(),
          destination: formData.destination,
          travelMonth: formData.travelMonth,
          travelers: Number(formData.travelers),
          source: "home-quick-quote",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Please try again.");
      }

      setIsSuccess(true);
      trackEvent("lead_submit", { form: "home_quick_quote", destination: formData.destination });
      setFormData({ name: "", email: "", whatsapp: "", destination: "", travelMonth: "", travelers: "2" });
      setErrors({});
    } catch (error) {
      const message = error instanceof Error ? error.message : "Please try again.";
      setErrors((current) => ({ ...current, whatsapp: message }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-[#fbf9f4] p-6 text-stone-900 shadow-[0_16px_40px_rgba(54,44,18,0.08)] sm:p-8 lg:p-10">
            {isSuccess ? (
              <div className="flex h-full flex-col justify-center rounded-2xl border border-[#d8d2c7] bg-white p-6 text-center shadow-[0_16px_40px_rgba(54,44,18,0.08)]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dff7e7] text-2xl text-[#1a7f4f]">✓</div>
                <h3 className="mt-4 text-2xl font-semibold text-stone-900">Thanks, we&apos;ll be in touch.</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Your trip interest has been captured. A Hodophile team member will reach out with the best-fit route and pricing.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2>Get a free trip plan</h2>
                <div>
                  <label className="block text-sm font-medium text-stone-700">
                    Full name
                    <input
                      required
                      value={formData.name}
                      onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
                      className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-[#c39a21] focus:ring-4 focus:ring-[#fcc000]/20"
                      placeholder="Your name"
                    />
                    {errors.name ? <span className="mt-1 block text-xs text-red-600">{errors.name}</span> : null}
                  </label>

                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-stone-700">
                    Phone or WhatsApp number
                    <input
                      required
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(event) => setFormData((current) => ({ ...current, whatsapp: event.target.value }))}
                      className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-[#c39a21] focus:ring-4 focus:ring-[#fcc000]/20"
                      placeholder="+92 300 0000000"
                    />
                    {errors.whatsapp ? <span className="mt-1 block text-xs text-red-600">{errors.whatsapp}</span> : null}
                  </label>

                  <label className="block text-sm font-medium text-stone-700">
                    Where do you want to go?
                    <select
                      required
                      value={formData.destination}
                      onChange={(event) => setFormData((current) => ({ ...current, destination: event.target.value }))}
                      className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-[#c39a21] focus:ring-4 focus:ring-[#fcc000]/20"
                    >
                      <option value="">Choose a destination</option>
                      <option value="Hunza">Hunza</option>
                      <option value="Skardu">Skardu</option>
                      <option value="Swat">Swat</option>
                      <option value="Naran Kaghan">Naran Kaghan</option>
                      <option value="Kashmir">Kashmir</option>
                      <option value="Custom Pakistan itinerary">Another Pakistan destination</option>
                    </select>
                    {errors.destination ? <span className="mt-1 block text-xs text-red-600">{errors.destination}</span> : null}
                  </label>

                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="site-button-primary w-full disabled:opacity-60"
                >
                  {isLoading ? "Submitting..." : <>Get my free plan</>}
                </button>
              </form>
            )}
          </div>
  );
}
