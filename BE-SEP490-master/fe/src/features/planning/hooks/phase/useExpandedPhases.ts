import { useMemo, useEffect, useCallback } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import {
  QUERY_PARAM_KEYS,
  QUERY_PARAM_CONFIG,
} from "@/data/config/query/query-params.config";

const SEP = QUERY_PARAM_CONFIG.multiValueSeparator;
const PARAM = QUERY_PARAM_KEYS.phases;

/** Convert 1-based indices from URL to phase UUIDs */
function indicesToIds(raw: string, phaseIds: string[]): string[] {
  return raw
    .split(SEP)
    .filter(Boolean)
    .map((s) => {
      const idx = Number(s);
      return Number.isInteger(idx) && idx >= 1 && idx <= phaseIds.length
        ? phaseIds[idx - 1]
        : undefined;
    })
    .filter((id): id is string => id !== undefined);
}

/** Convert phase UUIDs to 1-based indices for URL */
function idsToIndices(ids: string[], phaseIds: string[]): string {
  return ids
    .map((id) => phaseIds.indexOf(id) + 1)
    .filter((i) => i > 0)
    .join(SEP);
}

export function useExpandedPhases(phaseIds: string[]) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const expandedPhases = useMemo(() => {
    const hasParam = searchParams.has(PARAM);

    if (!hasParam && phaseIds.length > 0) {
      return [phaseIds[0]];
    }

    const raw = searchParams.get(PARAM);
    if (!raw) return [];
    return indicesToIds(raw, phaseIds);
  }, [searchParams, phaseIds]);

  const navigatePhases = useCallback(
    (ids: string[]) => {
      const value = idsToIndices(ids, phaseIds);
      navigate(`${pathname}?${PARAM}=${value}`, { replace: true });
    },
    [navigate, pathname, phaseIds],
  );

  // Sync computed default to URL on initial load
  useEffect(() => {
    const normalized = idsToIndices(expandedPhases, phaseIds);
    const current = searchParams.get(PARAM) ?? "";
    if (normalized !== current) {
      navigatePhases(expandedPhases);
    }
  }, [expandedPhases, phaseIds, searchParams, navigatePhases]);

  const togglePhase = useCallback(
    (phaseId: string) => {
      const next = expandedPhases.includes(phaseId)
        ? expandedPhases.filter((id) => id !== phaseId)
        : [...expandedPhases, phaseId];
      navigatePhases(next);
    },
    [expandedPhases, navigatePhases],
  );

  return {
    expandedPhases,
    setExpandedPhases: navigatePhases,
    togglePhase,
  };
}
