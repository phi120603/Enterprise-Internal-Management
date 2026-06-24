import { Accordion } from "./index";

export function AccordionDemo() {
  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h3>Accordion Component Demo</h3>

      <Accordion allowMultiple defaultOpenItems={["item-1"]}>
        <Accordion.Item id="item-1">
          <Accordion.Trigger id="item-1">
            {({ open }) => <span>Section 1 {open ? "▼" : "▶"}</span>}
          </Accordion.Trigger>
          <Accordion.Content id="item-1">
            <p>
              This is the content for section 1. You can put any content here.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item id="item-2">
          <Accordion.Trigger id="item-2">
            {({ open }) => <span>Section 2 {open ? "▼" : "▶"}</span>}
          </Accordion.Trigger>
          <Accordion.Content id="item-2">
            <p>
              This is the content for section 2. Multiple sections can be open
              at once.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item id="item-3">
          <Accordion.Trigger id="item-3">
            {({ open }) => <span>Section 3 {open ? "▼" : "▶"}</span>}
          </Accordion.Trigger>
          <Accordion.Content id="item-3">
            <p>This is the content for section 3.</p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>

      <h3 style={{ marginTop: "20px" }}>Disabled Accordion Demo</h3>
      <Accordion disabled defaultOpenItems={["disabled-1"]}>
        <Accordion.Item id="disabled-1">
          <Accordion.Trigger id="disabled-1">
            {({ open }) => <span>Disabled section {open ? "▼" : "▶"}</span>}
          </Accordion.Trigger>
          <Accordion.Content id="disabled-1">
            <p>
              This content will stay hidden because the accordion is disabled.
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
