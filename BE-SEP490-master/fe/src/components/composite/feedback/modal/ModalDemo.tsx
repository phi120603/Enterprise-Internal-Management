import { useState } from "react";
import { Modal, MODAL_WIDTH } from "./Modal";

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Modal Demo</h1>

      <button onClick={() => setOpen(true)}>Open Modal</button>

      <Modal
        title="Example Modal"
        width={MODAL_WIDTH.lg}
        open={open}
        onClose={() => setOpen(false)}
        closeOnEscape={false}
        closeOnOverlayClick={false}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <p>
            This content is passed through <code>children</code>. Any JSX can go
            here: forms, tables, text, or other components.
          </p>

          <input placeholder="Example input" />

          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => alert("Confirmed")}>Confirm</button>

            <button onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
