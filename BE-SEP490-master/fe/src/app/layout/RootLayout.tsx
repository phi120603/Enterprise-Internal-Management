import { Outlet, useMatches } from "react-router-dom";
import { useEffect } from "react";
import { AuthProvider, NavigationFeedbackProvider } from "../providers";
import { APP_CONFIG } from "@/data/config/app.config";
import { type RouteHandle } from "@/types";
import { type UIMatch } from "react-router-dom";
import { translateKey } from "@/lib/i18n";

type Match = UIMatch & {
  handle?: RouteHandle;
};

export function RootLayout() {
  const matches = useMatches() as Match[];

  const title =
    [...matches]
      .reverse()
      .map((match) => {
        const t = match.handle?.title;

        if (!t) return null;

        return typeof t === "function" ? t(match) : t;
      })
      .find(Boolean) ?? APP_CONFIG.appDefaultName;

  const localizedTitle = translateKey(title);

  useEffect(() => {
    document.title = localizedTitle;
  }, [localizedTitle]);

  return (
    <AuthProvider>
      <NavigationFeedbackProvider>
        <Outlet />
      </NavigationFeedbackProvider>
    </AuthProvider>
  );
}
