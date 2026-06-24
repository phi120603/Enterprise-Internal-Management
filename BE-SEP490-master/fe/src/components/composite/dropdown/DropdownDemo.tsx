import { DropdownRoot } from "./DropdownRoot";
import { DropdownTrigger } from "./DropdownTrigger";
import { DropdownContent } from "./DropdownContent";
import { DropdownItem } from "./DropdownItem";
import { Button } from "../button";
import { useToggle } from "@/hooks/core";

export function DropdownDemo() {
  const {
    value: controlledOpen,
    setTrue: open,
    setFalse: close,
    toggle,
    setValue: setControlledOpen,
  } = useToggle(false);

  return (
    <div
      style={{
        padding: 80,
        display: "flex",
        flexDirection: "column",
        gap: 40,
      }}
    >
      {/* ---------------------------------- */}
      {/* Uncontrolled DropdownRoot */}
      {/* ---------------------------------- */}
      <section>
        <h3>Uncontrolled</h3>

        <DropdownRoot>
          <DropdownTrigger>
            <Button>Open Menu</Button>
          </DropdownTrigger>

          <DropdownContent>
            <DropdownItem onSelect={() => console.log("Profile")}>
              Profile
            </DropdownItem>

            <DropdownItem onSelect={() => console.log("Settings")}>
              Settings
            </DropdownItem>

            <DropdownItem onSelect={() => console.log("Logout")}>
              Logout
            </DropdownItem>
          </DropdownContent>
        </DropdownRoot>
      </section>

      {/* ---------------------------------- */}
      {/* Default Open */}
      {/* ---------------------------------- */}
      <section>
        <h3>Default Open</h3>

        <DropdownRoot defaultOpen>
          <DropdownTrigger>
            <Button>Default Open</Button>
          </DropdownTrigger>

          <DropdownContent>
            <DropdownItem>Item 1</DropdownItem>
            <DropdownItem>Item 2</DropdownItem>
          </DropdownContent>
        </DropdownRoot>
      </section>

      {/* ---------------------------------- */}
      {/* Controlled */}
      {/* ---------------------------------- */}
      <section>
        <h3>Controlled</h3>

        <div style={{ display: "flex", gap: 12 }}>
          <Button onClick={open}>Open</Button>
          <Button onClick={close}>Close</Button>
          <Button onClick={toggle}>Toggle</Button>
        </div>

        <div style={{ marginTop: 16 }}>
          <DropdownRoot open={controlledOpen} onOpenChange={setControlledOpen}>
            <DropdownTrigger>
              <Button>Controlled Menu</Button>
            </DropdownTrigger>

            <DropdownContent>
              <DropdownItem>Controlled A</DropdownItem>
              <DropdownItem>Controlled B</DropdownItem>
            </DropdownContent>
          </DropdownRoot>
        </div>
      </section>

      {/* ---------------------------------- */}
      {/* Multiple Independent Dropdowns */}
      {/* ---------------------------------- */}
      <section>
        <h3>Multiple Instances</h3>

        <div style={{ display: "flex", gap: 24 }}>
          <DropdownRoot>
            <DropdownTrigger>
              <Button>Menu 1</Button>
            </DropdownTrigger>

            <DropdownContent>
              <DropdownItem>One</DropdownItem>
              <DropdownItem>Two</DropdownItem>
            </DropdownContent>
          </DropdownRoot>

          <DropdownRoot>
            <DropdownTrigger>
              <Button>Menu 2</Button>
            </DropdownTrigger>

            <DropdownContent>
              <DropdownItem>A</DropdownItem>
              <DropdownItem>B</DropdownItem>
            </DropdownContent>
          </DropdownRoot>
        </div>
      </section>

      {/* ---------------------------------- */}
      {/* Behavior Tests */}
      {/* ---------------------------------- */}
      <section>
        <h3>Behavior Tests</h3>
        <p>
          • Click outside → closes
          <br />
          • Press Escape → closes
          <br />• Click item → closes
        </p>

        <DropdownRoot>
          <DropdownTrigger>
            <Button>Test Behavior</Button>
          </DropdownTrigger>

          <DropdownContent>
            <DropdownItem onSelect={() => alert("Selected 1")}>
              Action 1
            </DropdownItem>

            <DropdownItem onSelect={() => alert("Selected 2")}>
              Action 2
            </DropdownItem>
          </DropdownContent>
        </DropdownRoot>
      </section>
    </div>
  );
}
