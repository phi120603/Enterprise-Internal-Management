import { ColorBadge, COLOR_BADGE_VARIANTS } from "@/components/ui/color-badge";

type Assignee = { id: string; name: string };

type TaskAssigneeBadgesProps = {
  assignees: Assignee[];
  currentUserId?: string;
};

export function TaskAssigneeBadges({
  assignees,
  currentUserId,
}: TaskAssigneeBadgesProps) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
      {assignees.map((a) => (
        <ColorBadge
          key={a.id}
          variant={
            a.id === currentUserId
              ? COLOR_BADGE_VARIANTS.greenTag
              : COLOR_BADGE_VARIANTS.blueTag
          }
        >
          {a.name}
        </ColorBadge>
      ))}
    </div>
  );
}
