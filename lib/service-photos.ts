/** Small product photos for the service cards, keyed by appliance. Unknown titles fall back to the stored icon. */
const RESIDENTIAL = new Set([
  "refrigerator", "washer", "ice-machine", "dryer", "dishwasher", "oven", "cooktop",
  "microwave", "wine-cooler", "freezer", "garbage-disposal", "stove", "range",
]);
const COMMERCIAL = new Set([...RESIDENTIAL, "vent-hood"]);

export function servicePhoto(title: unknown, commercial: boolean): string | null {
  const key = String(title ?? "")
    .trim()
    .toLowerCase()
    .replace(/^commercial\s+/, "")
    .replace(/\s+repair$/, "")
    .replace(/\s+/g, "-");
  const known = commercial ? COMMERCIAL : RESIDENTIAL;
  return known.has(key) ? `/images/services/${commercial ? "com" : "res"}-${key}.webp` : null;
}
