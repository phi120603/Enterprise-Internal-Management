import { useMemo, useCallback } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import {
  QUERY_PARAM_KEYS,
  QUERY_PARAM_CONFIG,
} from "@/data/config/query/query-params.config";

const SEP = QUERY_PARAM_CONFIG.multiValueSeparator;
const PARAM = QUERY_PARAM_KEYS.perms;

/** Convert 1-based indices from URL to perm UUIDs */
function indicesToIds(raw: string, permIds: string[]): string[] {
  return raw
    .split(SEP)
    .filter(Boolean)
    .map((s) => {
      const idx = Number(s);
      return Number.isInteger(idx) && idx >= 1 && idx <= permIds.length
        ? permIds[idx - 1]
        : undefined;
    })
    .filter((id): id is string => id !== undefined);
}

/** Convert perm UUIDs to 1-based indices for URL */
function idsToIndices(ids: string[], permIds: string[]): string {
  return ids
    .map((id) => permIds.indexOf(id) + 1)
    .filter((i) => i > 0)
    .join(SEP);
}

export function useExpandedPerms(permIds: string[]) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const expandedPerms = useMemo(() => {
    const raw = searchParams.get(PARAM);
    if (!raw) return [];
    return indicesToIds(raw, permIds);
  }, [searchParams, permIds]);

  const navigatePerms = useCallback(
    (ids: string[]) => {
      const value = idsToIndices(ids, permIds);
      navigate(`${pathname}?${PARAM}=${value}`, { replace: true });
    },
    [navigate, pathname, permIds],
  );

  const togglePerm = useCallback(
    (permId: string) => {
      const next = expandedPerms.includes(permId)
        ? expandedPerms.filter((id) => id !== permId)
        : [...expandedPerms, permId];
      navigatePerms(next);
    },
    [expandedPerms, navigatePerms],
  );

  return {
    expandedPerms,
    setExpandedPerms: navigatePerms,
    togglePerm,
  };
}
