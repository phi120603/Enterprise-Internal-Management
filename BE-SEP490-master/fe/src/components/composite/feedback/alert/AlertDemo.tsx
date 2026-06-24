import { Alert, ALERT_VARIANTS } from "./Alert";

export function AlertDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        maxWidth: "400px",
      }}
    >
      <Alert variant={ALERT_VARIANTS.info}>Default info alert message.</Alert>

      <Alert variant={ALERT_VARIANTS.success}>Login successful.</Alert>

      <Alert variant={ALERT_VARIANTS.error}>Invalid email or password.</Alert>

      <Alert variant={ALERT_VARIANTS.warning}>
        Your session will expire soon.
      </Alert>
    </div>
  );
}
