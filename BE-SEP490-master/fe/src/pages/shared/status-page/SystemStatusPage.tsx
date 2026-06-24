import { useLocale, useTheme } from "@/app/providers";
import { BackgroundWaves } from "@/app/layout/regions";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { LanguageToggle } from "@/components/composite/language-toggle";
import { ThemeToggle } from "@/components/composite/theme-toggle";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { isDarkTheme } from "@/utils";
import clsx from "clsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./SystemStatusPage.module.css";

type SystemStatusPageProps = {
  statusLabel: string;
  heading: string;
  description: string;
  detail?: string;
  fullPage?: boolean;
};

export function SystemStatusPage({
  statusLabel,
  heading,
  description,
  detail,
  fullPage = false,
}: SystemStatusPageProps) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const isDark = isDarkTheme(theme);
  const [isReloading, setIsReloading] = useState(false);

  const handleReload = () => {
    if (typeof window === "undefined" || isReloading) return;

    setIsReloading(true);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const url = new URL(window.location.href);
        url.searchParams.set("_r", Date.now().toString());
        window.location.assign(url.toString());
      });
    });
  };

  return (
    <div className={clsx(styles.page, fullPage && styles.pageFull)}>
      {fullPage ? (
        <>
          <div className={styles.background} aria-hidden="true">
            <BackgroundWaves />
          </div>

          <div className={styles.toggleArea}>
            <LanguageToggle
              locale={locale}
              onToggle={toggleLocale}
              buttonClassName={styles.toggleButton}
            />

            <ThemeToggle
              isDark={isDark}
              onToggle={toggleTheme}
              buttonClassName={styles.toggleButton}
              iconClassName={styles.themeToggleIcon}
            />
          </div>
        </>
      ) : null}

      <main className={clsx(styles.main, fullPage && styles.mainFull)}>
        <Card className={styles.card}>
          <div className={styles.statusBadge}>{statusLabel}</div>

          <div className={styles.copyBlock}>
            <Heading level={1} className={styles.heading}>
              {heading}
            </Heading>

            <Text
              as="p"
              textSize={TEXT_SIZES.lg}
              tone={TEXT_TONES.secondary}
              className={styles.description}
            >
              {description}
            </Text>

            {detail ? (
              <Text
                as="p"
                textSize={TEXT_SIZES.sm}
                tone={TEXT_TONES.muted}
                className={styles.detail}
              >
                {detail}
              </Text>
            ) : null}
          </div>

          <div className={styles.actions}>
            <Button
              type="button"
              radius={BUTTON_RADIUS.full}
              disabled={isReloading}
              onClick={() => navigate(ROUTES.home.path)}
            >
              {MESSAGES.system.backToHome}
            </Button>

            <Button
              type="button"
              variant={BUTTON_VARIANTS.ghost}
              radius={BUTTON_RADIUS.full}
              loading={isReloading}
              onClick={handleReload}
            >
              {MESSAGES.system.reloadPage}
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
