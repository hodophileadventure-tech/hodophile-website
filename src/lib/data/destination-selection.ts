const NORTHERN_DESTINATIONS = new Set(["Skardu", "Hunza", "Astore", "Fairy Meadows"]);
const WESTERN_DESTINATIONS = new Set(["Swat", "Kashmir", "Nathia Gali", "Murree"]);

export function withRequiredCustomDestinations(destinations: readonly string[]): string[] {
  const hasSwat = destinations.includes("Swat");
  const requiresBalakot = hasSwat && destinations.includes("Kashmir");
  const next = [...new Set(destinations)].filter((city) => city !== "Malam Jabba" && city !== "Balakot");

  if (hasSwat) {
    next.splice(next.indexOf("Swat") + 1, 0, "Malam Jabba");
  }

  if (requiresBalakot) {
    const swatIndex = next.indexOf("Swat");
    const kashmirIndex = next.indexOf("Kashmir");
    const insertAfter = swatIndex < kashmirIndex ? "Malam Jabba" : "Kashmir";
    next.splice(next.indexOf(insertAfter) + 1, 0, "Balakot");
  }

  return next;
}

export function isDestinationSelectionLocked(
  selectedDestinations: readonly string[],
  candidate: string,
): boolean {
  if (NORTHERN_DESTINATIONS.has(candidate)) {
    return selectedDestinations.some((city) => WESTERN_DESTINATIONS.has(city));
  }

  if (WESTERN_DESTINATIONS.has(candidate)) {
    return selectedDestinations.some((city) => NORTHERN_DESTINATIONS.has(city));
  }

  return false;
}
