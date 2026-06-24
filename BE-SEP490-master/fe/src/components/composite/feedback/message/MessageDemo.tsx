import { Message, MESSAGE_VARIANTS } from "./Message";

export function MessageDemo() {
  return (
    <div
      style={{
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        maxWidth: "400px",
      }}
    >
      <h3>Message Variants</h3>

      <Message>This is a neutral message.</Message>

      <Message variant={MESSAGE_VARIANTS.helper}>
        This is a helper message.
      </Message>

      <Message variant={MESSAGE_VARIANTS.error}>
        This is an error message.
      </Message>

      <Message variant={MESSAGE_VARIANTS.success}>
        This is a success message.
      </Message>

      <Message variant={MESSAGE_VARIANTS.warning}>
        This is a warning message.
      </Message>
    </div>
  );
}
