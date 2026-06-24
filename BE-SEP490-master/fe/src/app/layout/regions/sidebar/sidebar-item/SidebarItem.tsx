import { type SidebarItemConfig } from "@/data/config/sidebar.config";
import { SidebarNavLink } from "./sidebar-nav-link";
import { SidebarCollapsible } from "./sidebar-collapsible";
import styles from "./SidebarItem.module.css";
import clsx from "clsx";
import { translateKey } from "@/lib/i18n";

type SidebarItemProps = {
  sidebarItem: SidebarItemConfig;
  activePath: string;
  depth?: number;
};

export function SidebarItem({
  sidebarItem,
  activePath,
  depth = 1,
}: SidebarItemProps) {
  const hasChildren = sidebarItem.children && sidebarItem.children.length > 0;
  const label = translateKey(sidebarItem.label);
  const isItemActive = isSidebarItemActive(sidebarItem, activePath);

  if (hasChildren) {
    return (
      <div className={styles.item}>
        <SidebarCollapsible
          label={label}
          icon={sidebarItem.icon}
          depth={depth}
          className={clsx(
            isItemActive && styles.active,
            styles[`depth_${depth}`],
          )}
        >
          {sidebarItem.children!.map((child) => (
            <SidebarItem
              key={child.key}
              activePath={activePath}
              sidebarItem={child}
              depth={depth + 1}
            />
          ))}
        </SidebarCollapsible>
      </div>
    );
  }

  return (
    <div className={styles.item}>
      <SidebarNavLink
        to={sidebarItem.path!}
        icon={sidebarItem.icon}
        depth={depth}
        className={clsx(
          isItemActive && styles.active,
          styles[`depth_${depth}`],
        )}
      >
        {label}
      </SidebarNavLink>
    </div>
  );
}

export function isSidebarItemActive(
  item: SidebarItemConfig,
  pathname: string,
): boolean {
  if (item.activePrefix && pathname.startsWith(item.activePrefix)) {
    return true;
  }

  if (item.path && pathname === item.path) {
    return true;
  }

  if (item.children) {
    return item.children.some((child) => isSidebarItemActive(child, pathname));
  }

  return false;
}
