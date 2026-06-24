import { Button, BUTTON_VARIANTS } from "./Button";

export function ButtonDemo() {
  return (
    <div
      style={{
        display: "grid",
        gap: 12,
        padding: 24,
        width: 300,
      }}
    >
      {/* Default */}
      <Button>Default</Button>

      {/* Variants */}
      <Button variant={BUTTON_VARIANTS.primary}>Primary</Button>
      <Button variant={BUTTON_VARIANTS.success}>Success</Button>
      <Button variant={BUTTON_VARIANTS.danger}>Danger</Button>
      <Button variant={BUTTON_VARIANTS.ghost}>Ghost</Button>

      {/* States */}
      <Button disabled>Disabled</Button>
      <Button loading>Loading</Button>

      {/* Full width test */}
      <div style={{ width: 200 }}>
        <Button style={{ width: "100%" }}>Container 200px</Button>
      </div>

      {/* Custom class test */}
      <Button className="custom-test">Custom Class</Button>
    </div>
  );
}
