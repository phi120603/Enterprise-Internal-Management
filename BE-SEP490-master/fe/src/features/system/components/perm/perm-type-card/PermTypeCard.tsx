import { Card } from "@/components/ui/card";
import { type PermTableUi } from "@/features/system/entities/perm";
import { PermCard } from "./perm-card/PermCard";
import styles from "./PermTypeCard.module.css";

type Props = {
  id?: string;
  type: string;
  perms: PermTableUi[];
  getPermTitle?: (perm: PermTableUi) => string;
  expandedIds: string[];
  onToggle: (id: string) => void;
  canView: boolean;
  canViewAdmin: boolean;
  canUpdate: boolean;
  canUpdateAdmin: boolean;
};

export function PermTypeCard({
  id,
  type,
  perms,
  getPermTitle,
  expandedIds,
  onToggle,
  canView,
  canViewAdmin,
  canUpdate,
  canUpdateAdmin,
}: Props) {
  return (
    <Card id={id} title={type}>
      <div className={styles.list}>
        {perms.map((perm) => (
          <PermCard
            key={perm.id}
            perm={perm}
            title={getPermTitle?.(perm)}
            isExpanded={expandedIds.includes(perm.id)}
            onToggle={() => onToggle(perm.id)}
            canView={perm.adminPermission ? canViewAdmin : canView}
            canUpdate={perm.adminPermission ? canUpdateAdmin : canUpdate}
          />
        ))}
      </div>
    </Card>
  );
}
