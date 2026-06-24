import { TEXT_TONES } from "../../typography/text";
import { Label } from "./Label";

export function LabelDemo() {
  return (
    <div
      style={{
        padding: "24px",
        maxWidth: "400px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {/* Default */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <Label htmlFor="email">Email</Label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          style={{ padding: "8px", fontSize: "14px" }}
        />
      </div>

      {/* Required */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <Label htmlFor="password" tone={TEXT_TONES.success} required>
          Password
        </Label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          style={{ padding: "8px", fontSize: "14px" }}
        />
      </div>

      {/* Muted */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <Label tone={TEXT_TONES.muted}>Optional note</Label>
        <input
          type="text"
          placeholder="Additional info"
          style={{ padding: "8px", fontSize: "14px" }}
        />
      </div>
    </div>
  );
}
