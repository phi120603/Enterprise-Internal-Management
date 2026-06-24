import clsx from "clsx";
import { useLocation } from "react-router-dom";
import { Icon, type IconKey } from "@/components/ui/icon";
import {
  LINK_TEXT_WEIGHTS,
  LINK_TEXT_SIZES,
  Link,
  type LinkProps,
} from "@/components/ui/navigation";
import sidebarItemStyles from "../SidebarItem.module.css";

type SidebarNavLinkProps = {
  depth?: number;
  icon?: IconKey;
  className?: string;
} & Omit<LinkProps, "icon">;

export function SidebarNavLink({
  depth = 1,
  icon,
  className,
  children,
  onClick,
  ...props
}: SidebarNavLinkProps) {
  const location = useLocation();
  const showDot = depth >= 3;

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    const targetPath =
      typeof props.to === "string" ? props.to : props.to?.pathname;
    if (targetPath === location.pathname) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return (
    <Link
      {...props}
      onClick={handleClick}
      textSize={LINK_TEXT_SIZES.sm}
      weight={LINK_TEXT_WEIGHTS.medium}
      className={clsx(sidebarItemStyles.itemRow, className)}
    >
      {icon && (
        <span className={sidebarItemStyles.itemIcon}>
          <Icon name={icon} />
        </span>
      )}

      <span className={sidebarItemStyles.labelWrapper}>
        {showDot && <span className={sidebarItemStyles.dot} />}
        {children}
      </span>
    </Link>
  );
}
