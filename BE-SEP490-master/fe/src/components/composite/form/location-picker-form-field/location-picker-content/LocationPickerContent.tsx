import { useState, useCallback, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { type LatLng } from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./LocationPickerContent.module.css";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { MESSAGES } from "@/data/constants/messages";
import { APP_CONFIG } from "@/data/config/app.config";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { translateKey, reverseGeocode, initLeafletIcons } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const DEFAULT_CENTER: [number, number] = [
  APP_CONFIG.map.defaultCenter.lat,
  APP_CONFIG.map.defaultCenter.lng,
];
const DEFAULT_ZOOM = APP_CONFIG.map.defaultZoom;

type LocationPickerContentProps = {
  initialAddress?: string;
  onSelect: (address: string) => void;
  onCancel: () => void;
};

function MapClickHandler({ onPick }: { onPick: (latlng: LatLng) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng);
    },
  });
  return null;
}

export function LocationPickerContent({
  onSelect,
  onCancel,
}: LocationPickerContentProps) {
  const [markerPos, setMarkerPos] = useState<LatLng | null>(null);
  const [address, setAddress] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initLeafletIcons();
  }, []);

  const handleMapClick = useCallback(async (latlng: LatLng) => {
    setMarkerPos(latlng);
    setLoading(true);
    setError(null);

    try {
      const resolved = await reverseGeocode(latlng.lat, latlng.lng);
      setAddress(resolved);
    } catch {
      setError(translateKey(LOCALE_KEYS.common.locationPicker.geocodeError));
      setAddress(`${latlng.lat.toFixed(6)}, ${latlng.lng.toFixed(6)}`);
    } finally {
      setLoading(false);
    }
  }, []);

  function handleConfirm() {
    if (address) onSelect(address);
  }

  return (
    <div className={styles.container}>
      <p className={styles.hint}>
        {translateKey(LOCALE_KEYS.common.locationPicker.hint)}
      </p>

      <div className={styles.mapWrapper}>
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={DEFAULT_ZOOM}
          className={styles.map}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <MapClickHandler onPick={handleMapClick} />
          {markerPos && <Marker position={markerPos} />}
        </MapContainer>
      </div>

      <DetailField
        label={translateKey(
          LOCALE_KEYS.common.locationPicker.selectedAddressLabel,
        )}
        value={
          loading
            ? translateKey(LOCALE_KEYS.common.locationPicker.loading)
            : error
              ? error
              : address ||
                translateKey(LOCALE_KEYS.common.locationPicker.noLocation)
        }
        span={2}
      />

      <div className={styles.actions}>
        <Button
          type="button"
          variant={BUTTON_VARIANTS.ghost}
          radius={BUTTON_RADIUS.full}
          onClick={onCancel}
        >
          {MESSAGES.system.cancel}
        </Button>
        <Button
          type="button"
          variant={BUTTON_VARIANTS.primaryGradient}
          radius={BUTTON_RADIUS.full}
          disabled={!address || loading}
          onClick={handleConfirm}
        >
          {translateKey(LOCALE_KEYS.common.locationPicker.confirm)}
        </Button>
      </div>
    </div>
  );
}
