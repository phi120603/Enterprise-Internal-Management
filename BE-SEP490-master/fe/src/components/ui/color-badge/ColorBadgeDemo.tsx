import { ColorBadge, COLOR_BADGE_VARIANTS } from "./ColorBadge";

const BADGE_DEMO_ITEMS = [
  { label: "blue Tag", variant: COLOR_BADGE_VARIANTS.blueTag },
  { label: "green Tag", variant: COLOR_BADGE_VARIANTS.greenTag },
  { label: "teal Tag", variant: COLOR_BADGE_VARIANTS.tealTag },
  { label: "purple Tag", variant: COLOR_BADGE_VARIANTS.purpleTag },
  { label: "red Tag", variant: COLOR_BADGE_VARIANTS.redTag },
  { label: "yellow Tag", variant: COLOR_BADGE_VARIANTS.yellowTag },
  { label: "orange Tag", variant: COLOR_BADGE_VARIANTS.orangeTag },
  { label: "magenta Tag", variant: COLOR_BADGE_VARIANTS.magentaTag },
  { label: "lime Tag", variant: COLOR_BADGE_VARIANTS.limeTag },
  { label: "grey Tag", variant: COLOR_BADGE_VARIANTS.greyTag },
] as const;

export function ColorBadgeDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "24px",
      }}
    >
      <div>Color Badge</div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {BADGE_DEMO_ITEMS.map((item) => (
          <ColorBadge key={item.variant} variant={item.variant}>
            {item.label}
          </ColorBadge>
        ))}
      </div>
    </div>
  );
}
