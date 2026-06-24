/**
 * Reverse-geocode a coordinate to a human-readable address string.
 * Currently backed by Nominatim (OpenStreetMap). Swap the implementation
 * here if you ever switch geocoding providers.
 */
export async function reverseGeocode(
  lat: number,
  lng: number,
): Promise<string> {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=vi`,
    { headers: { "Accept-Language": "vi" } },
  );
  if (!res.ok) throw new Error("Geocoding failed");
  const data = (await res.json()) as { display_name?: string };
  return data.display_name ?? `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

// Leaflet marker icon assets — only imported here, nowhere else
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import L from "leaflet";

/**
 * Fix broken default marker icons caused by bundler asset hashing.
 * This is leaflet-specific setup — call once before rendering any map.
 * Remove / replace this function when switching map libraries.
 */
export function initLeafletIcons() {
  delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)
    ._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
  });
}
