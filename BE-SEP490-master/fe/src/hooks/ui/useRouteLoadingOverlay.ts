import { useLocation, useNavigation } from "react-router-dom";
import { APP_CONFIG } from "@/data/config/app.config";
import { useNavigationIntentPath } from "@/utils/navigation-intent.util";
import { useDelayedVisibility } from "../core";

export function useRouteLoadingOverlay() {
  const location = useLocation();
  const navigation = useNavigation();
  const intentPath = useNavigationIntentPath();

  const pendingPath =
    navigation.state !== "idle"
      ? (navigation.location?.pathname ?? intentPath)
      : intentPath;

  const hasPendingPath = !!pendingPath && pendingPath !== location.pathname;

  const isRouterNavigating = navigation.state !== "idle";

  const shouldBeVisible = isRouterNavigating || hasPendingPath;

  return useDelayedVisibility(shouldBeVisible, {
    showDelayMs: APP_CONFIG.ui.loading.showDelayMs,
    minVisibleMs: APP_CONFIG.ui.loading.mainMinVisibleMs,
  });
}
