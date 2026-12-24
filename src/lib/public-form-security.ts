const recentRequests = new Map<string, number[]>();

export function allowPublicFormRequest(identifier: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const timestamps = (recentRequests.get(identifier) ?? []).filter((timestamp) => now - timestamp < windowMs);
  if (timestamps.length >= limit) {
    recentRequests.set(identifier, timestamps);
    return false;
  }
  timestamps.push(now);
  recentRequests.set(identifier, timestamps);
  return true;
}

export function getRequestIdentifier(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export function isValidPhone(value: unknown) {
  return typeof value === "string" && /^\+?[0-9 ()-]{7,20}$/.test(value.trim());
}
