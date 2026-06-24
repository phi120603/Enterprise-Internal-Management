import { type SidebarItemConfig } from "@/data/config/sidebar.config";
import { SidebarItem } from "./sidebar-item";
import styles from "./Sidebar.module.css";
import React from "react";
import clsx from "clsx";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
  BUTTON_HEIGHTS,
} from "@/components/composite/button";

type SidebarProps = {
  sidebarItems: SidebarItemConfig[];
  activePath: string;
  isOpen?: boolean;
  onClose?: () => void;
};

const Sidebar = React.memo(function Sidebar({
  sidebarItems,
  activePath,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      <div
        className={clsx(styles.overlay, isOpen && styles.overlayVisible)}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={clsx(styles.sidebar, isOpen && styles.sidebarOpen)}>
        <div className={styles.closeButtonWrapper}>
          <Button
            icon
            variant={BUTTON_VARIANTS.ghost}
            radius={BUTTON_RADIUS.full}
            height={BUTTON_HEIGHTS.sm}
            shadow={false}
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <Icon name={ICON_KEYS.close} className={styles.closeIcon} />
          </Button>
        </div>
        <div className={styles.sidebarList}>
          {sidebarItems.map((sidebarItem) => (
            <SidebarItem
              key={sidebarItem.key}
              activePath={activePath}
              depth={1}
              sidebarItem={sidebarItem}
            />
          ))}
        </div>
      </aside>
    </>
  );
});

export { Sidebar };
