import { type SidebarItemConfig } from "@/data/config/sidebar.config";
import { type ProfilePerms } from "@/entities/user";

type SidebarVisibilityPredicate = (item: SidebarItemConfig) => boolean;

export function createSidebarPermPredicate(
  perms: ProfilePerms,
): SidebarVisibilityPredicate {
  return (item) => {
    if (!item.permKey) return true;
    return perms[item.permKey];
  };
}

export function filterSidebarByVisibility(
  sidebarItems: SidebarItemConfig[],
  isVisible: SidebarVisibilityPredicate = () => true,
): SidebarItemConfig[] {
  return sidebarItems.reduce<SidebarItemConfig[]>((acc, item) => {
    if (!isVisible(item)) {
      return acc;
    }

    if (!item.children?.length) {
      acc.push(item);
      return acc;
    }

    const visibleChildren = filterSidebarByVisibility(item.children, isVisible);
    if (!visibleChildren.length) {
      return acc;
    }

    acc.push({
      ...item,
      children: visibleChildren,
    });
    return acc;
  }, []);
}
