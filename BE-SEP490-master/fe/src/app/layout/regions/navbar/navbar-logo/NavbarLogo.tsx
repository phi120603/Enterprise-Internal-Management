import { useTheme } from "@/app/providers";
import { Logo } from "@/components/composite/logo";
import styles from "./NavbarLogo.module.css";
import clsx from "clsx";
import { NavLink } from "@/components/ui/navigation";
import { ROUTES } from "@/data/config/routing/routes";
import { getThemeLogo } from "@/utils";

type NavbarLogoProps = {
  alt: string;
  className?: string;
};

export function NavbarLogo({ alt, className }: NavbarLogoProps) {
  const { theme } = useTheme();

  const logoSrc = getThemeLogo(theme);

  return (
    <NavLink to={ROUTES.home.path} className={clsx(styles.root, className)}>
      <Logo alt={alt} src={logoSrc} wrapperClassName={styles.imageWrapper} />
    </NavLink>
  );
}
