import { type ReactNode } from "react";
import { Icon, type IconKey, ArrowToggleIcon } from "@/components/ui/icon";
import { Collapsible } from "@/components/composite/collapsible";
import { Button } from "@/components/composite/button";
import styles from "./SidebarCollapsible.module.css";
import sidebarItemStyles from "../SidebarItem.module.css";
import clsx from "clsx";

type SidebarCollapsibleProps = {
  depth?: number;
  label: ReactNode;
  icon?: IconKey;
  className?: string;
  children: ReactNode;
};

export function SidebarCollapsible({
  depth = 1,
  label,
  icon,
  className,
  children,
}: SidebarCollapsibleProps) {
  const showDot = depth >= 3;

  return (
    <Collapsible>
      <Collapsible.Trigger asChild>
        {({ open }) => (
          <Button
            className={clsx(sidebarItemStyles.itemRow, className)}
            shadow={false}
          >
            {icon && (
              <span className={sidebarItemStyles.itemIcon}>
                <Icon name={icon} />
              </span>
            )}

            <span className={sidebarItemStyles.labelWrapper}>
              {showDot && <span className={sidebarItemStyles.dot} />}
              {label}
            </span>

            <span className={clsx(sidebarItemStyles.collapseIcon)}>
              <ArrowToggleIcon open={open} />
            </span>
          </Button>
        )}
      </Collapsible.Trigger>

      <Collapsible.Content className={styles.content}>
        {children}
      </Collapsible.Content>
    </Collapsible>
  );
}
