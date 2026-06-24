import { CollapsibleRoot } from "./CollapsibleRoot";
import { CollapsibleTrigger } from "./CollapsibleTrigger";
import { CollapsibleContent } from "./CollapsibleContent";
import { Button, BUTTON_VARIANTS } from "../button/Button";
import { Icon, ICON_KEYS } from "../../ui/icon";
import { useToggle } from "@/hooks/core";

export function CollapsibleDemo() {
  const {
    value: controlledOpen,
    toggle: toggleOpen,
    setValue: setControlledOpen,
  } = useToggle(false);

  return (
    <div style={{ padding: 24, display: "grid", gap: 32 }}>
      {/* ---------------------------------- */}
      {/* 1️⃣ Default (uses your Button) */}
      {/* ---------------------------------- */}

      <section>
        <h3>Default Trigger (Button)</h3>

        <CollapsibleRoot>
          <CollapsibleTrigger>Toggle Section</CollapsibleTrigger>

          <CollapsibleContent>
            <div
              style={{
                padding: 16,
                background: "var(--ui-surface)",
                border: "1px solid var(--ui-border)",
                borderRadius: "var(--radius-sm)",
                marginTop: 8,
              }}
            >
              This content is controlled internally.
            </div>
          </CollapsibleContent>
        </CollapsibleRoot>
      </section>

      {/* ---------------------------------- */}
      {/* 2️⃣ Sidebar Style (asChild) */}
      {/* ---------------------------------- */}

      <div style={{ width: 240 }}>
        <CollapsibleRoot defaultOpen>
          <CollapsibleTrigger className="sidebar-trigger">
            {({ open }) => (
              <>
                <span>Dashboard</span>

                <Icon
                  name={ICON_KEYS.sidebarArrow}
                  className="arrow"
                  style={{
                    transform: open ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </>
            )}
          </CollapsibleTrigger>

          <CollapsibleContent className="sidebar-content">
            <div className="item">Overview</div>
            <div className="item">Analytics</div>
            <div className="item">Reports</div>
          </CollapsibleContent>
        </CollapsibleRoot>
      </div>

      {/* ---------------------------------- */}
      {/* 3️⃣ Controlled Example */}
      {/* ---------------------------------- */}

      <section>
        <h3>Controlled Collapsible</h3>

        <Button variant={BUTTON_VARIANTS.ghost} onClick={toggleOpen}>
          Toggle From Outside
        </Button>

        <CollapsibleRoot open={controlledOpen} onOpenChange={setControlledOpen}>
          <CollapsibleTrigger>Controlled Trigger</CollapsibleTrigger>

          <CollapsibleContent>
            <div
              style={{
                padding: 16,
                background: "var(--ui-surface-muted)",
                borderRadius: "var(--radius-sm)",
                marginTop: 8,
              }}
            >
              This collapsible is controlled by external state.
            </div>
          </CollapsibleContent>
        </CollapsibleRoot>
      </section>
    </div>
  );
}
