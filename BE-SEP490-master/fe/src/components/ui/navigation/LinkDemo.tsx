import {
  LINK_TEXT_SIZES,
  LINK_TEXT_WEIGHTS,
  LINK_BUTTON_VARIANTS,
} from "./Anchor";
import { Link } from "./Link";
import { Anchor } from "./Anchor";

export function LinkDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-lg)",
        padding: "var(--space-xl)",
      }}
    >
      {/* =====================
          React Router Link
         ===================== */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-md)",
        }}
      >
        <h3>Router Link</h3>

        <Link to="/">Default Link</Link>

        <Link
          to="/profile"
          textSize={LINK_TEXT_SIZES.lg}
          weight={LINK_TEXT_WEIGHTS.semibold}
        >
          Large Link
        </Link>

        <Link
          to="/danger-zone"
          textSize={LINK_TEXT_SIZES.md}
          weight={LINK_TEXT_WEIGHTS.bold}
        >
          Bold Link
        </Link>

        <Link to="/test" disabled>
          Disabled Text Link
        </Link>

        <Link
          to="/dashboard"
          asButton
          buttonVariant={LINK_BUTTON_VARIANTS.primary}
        >
          Primary Button Link
        </Link>

        <Link
          to="/success"
          asButton
          buttonVariant={LINK_BUTTON_VARIANTS.success}
        >
          Success Button Link
        </Link>

        <Link to="/ghost" asButton buttonVariant={LINK_BUTTON_VARIANTS.ghost}>
          Ghost Button Link
        </Link>
      </div>

      <Link to="/test" asButton disabled>
        Disabled Button Link
      </Link>

      {/* =====================
          Anchor
         ===================== */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-md)",
        }}
      >
        <h3>Anchor</h3>

        <Anchor href="https://example.com">Default Anchor</Anchor>

        <Anchor
          href="https://example.com"
          TextSize={LINK_TEXT_SIZES.lg}
          weight={LINK_TEXT_WEIGHTS.semibold}
        >
          Large Anchor
        </Anchor>

        <Anchor
          href="https://example.com"
          TextSize={LINK_TEXT_SIZES.md}
          weight={LINK_TEXT_WEIGHTS.bold}
        >
          Bold Anchor
        </Anchor>

        <Anchor href="https://example.com" disabled>
          Disabled Anchor
        </Anchor>

        <Anchor
          href="https://example.com"
          asButton
          buttonVariant={LINK_BUTTON_VARIANTS.primary}
          external
        >
          Primary Button Anchor
        </Anchor>

        <Anchor
          href="https://example.com"
          asButton
          buttonVariant={LINK_BUTTON_VARIANTS.success}
          external
        >
          Success Button Anchor
        </Anchor>

        <Anchor
          href="https://example.com"
          asButton
          buttonVariant={LINK_BUTTON_VARIANTS.ghost}
          external
        >
          Ghost Button Anchor
        </Anchor>

        <Anchor href="https://example.com" asButton disabled>
          Disabled Button Anchor
        </Anchor>
      </div>
    </div>
  );
}
