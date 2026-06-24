import { useLocation } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";

type ApplicationBackNav = {
  backHref: string;
  backText: string;
};

/**
 * Returns the correct back-navigation href and label for an application type
 * detail page. When the user arrived from the combined application list
 * (`state.from === "applications"`), it points back to that list; otherwise
 * it falls back to the supplied defaults (the type-specific list).
 */
export function useApplicationBackNav(
  defaultHref: string,
  defaultText: string,
): ApplicationBackNav {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;

  if (from === "applications") {
    return {
      backHref: ROUTES.application.applications.path,
      backText: MESSAGES.navigation.backToList.application,
    };
  }

  if (from === "home") {
    return {
      backHref: ROUTES.home.path,
      backText: MESSAGES.navigation.backToList.home,
    };
  }

  return { backHref: defaultHref, backText: defaultText };
}
