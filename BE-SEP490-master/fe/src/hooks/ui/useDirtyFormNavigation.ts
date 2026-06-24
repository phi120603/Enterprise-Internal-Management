import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNavigationBlocker } from "./useNavigationBlocker";

export type RedirectPathTarget = {
  path: string;
};

export function useDirtyFormNavigation() {
  const navigate = useNavigate();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] =
    useState<RedirectPathTarget | null>(null);

  useNavigationBlocker({
    when: () => isFormDirty && !redirectTarget,
  });

  useEffect(() => {
    if (!redirectTarget) return;

    navigate(redirectTarget.path);
  }, [navigate, redirectTarget]);

  return {
    setIsFormDirty,
    setRedirectTarget,
  };
}
