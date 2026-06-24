import { useEffect, useMemo } from "react";
import { PageTitle } from "@/components/composite/page-title";
import { DataState } from "@/components/states/DataState";
import { usePermList } from "@/features/system/hooks/perm";
import { useExpandedPerms } from "@/features/system/hooks/perm";
import { mapPermTableDomainToUi } from "@/features/system/entities/perm";
import { PermTypeCard } from "@/features/system/components/perm";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  TableOfContents,
  useGroupedToc,
} from "@/components/composite/table-of-contents";
import { ContentsButton } from "@/components/composite/buttons/contents-button";
import styles from "./PermListPage.module.css";

const PERM = LOCALE_KEYS.system.perm;

export function PermListPage() {
  const { response, loading, error } = usePermList();

  const permUiList = useMemo(
    () => response?.permList.map(mapPermTableDomainToUi) ?? [],
    [response],
  );

  const groupedByType = useMemo(() => {
    const map = new Map<string, typeof permUiList>();
    for (const perm of permUiList) {
      const group = map.get(perm.permissionType);
      if (group) {
        group.push(perm);
      } else {
        map.set(perm.permissionType, [perm]);
      }
    }
    return map;
  }, [permUiList]);

  // Use visual (grouped) order for URL indices so ?perms=1,2,3 matches display order
  const permIds = useMemo(
    () =>
      Array.from(groupedByType.values())
        .flat()
        .map((p) => p.id),
    [groupedByType],
  );

  const permIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    permIds.forEach((id, index) => {
      map.set(id, index + 1);
    });
    return map;
  }, [permIds]);

  const getPermIndexedLabel = (perm: { id: string; name: string }) => {
    const index = permIndexMap.get(perm.id);
    return index ? `${index}. ${perm.name}` : perm.name;
  };

  const { expandedPerms, setExpandedPerms, togglePerm } =
    useExpandedPerms(permIds);

  const canViewPermMap = useMemo(() => {
    const map = new Map<string, boolean>();
    const canViewPermission = response?.perms.canViewPermission ?? false;
    const canViewAdminPermission =
      response?.perms.canViewAdminPermission ?? false;

    for (const perm of permUiList) {
      map.set(
        perm.id,
        perm.adminPermission ? canViewAdminPermission : canViewPermission,
      );
    }

    return map;
  }, [permUiList, response]);

  const safeExpandedPerms = useMemo(
    () => expandedPerms.filter((id) => canViewPermMap.get(id) === true),
    [expandedPerms, canViewPermMap],
  );

  useEffect(() => {
    if (expandedPerms.length !== safeExpandedPerms.length) {
      setExpandedPerms(safeExpandedPerms);
    }
  }, [expandedPerms, safeExpandedPerms, setExpandedPerms]);

  const { tocOpen, setTocOpen, tocEntries, getTocTypeId } = useGroupedToc(
    groupedByType,
    {
      typeIdPrefix: "toc-type",
      itemIdPrefix: "toc-perm",
      getItemId: (perm) => perm.id,
      getItemLabel: getPermIndexedLabel,
    },
  );

  return (
    <div className={styles.page}>
      <PageTitle title={translateKey(PERM.pages.list)} />
      <DataState
        loading={loading}
        error={!!error}
        errorMessage={translateKey(PERM.errors.loadListFailed)}
        isEmpty={!loading && !error && permUiList.length === 0}
        emptyMessage={translateKey(PERM.errors.emptyList)}
      >
        <div className={styles.list}>
          {Array.from(groupedByType.entries()).map(([type, perms], index) => (
            <PermTypeCard
              key={type}
              id={getTocTypeId(index)}
              type={type}
              perms={perms}
              getPermTitle={getPermIndexedLabel}
              expandedIds={safeExpandedPerms}
              onToggle={togglePerm}
              canView={response?.perms.canViewPermission ?? false}
              canViewAdmin={response?.perms.canViewAdminPermission ?? false}
              canUpdate={response?.perms.canUpdatePermission ?? false}
              canUpdateAdmin={response?.perms.canUpdateAdminPermission ?? false}
            />
          ))}
        </div>
      </DataState>
      <div className={styles.tocAction}>
        <TableOfContents
          entries={tocEntries}
          open={tocOpen}
          onOpenChange={setTocOpen}
          trigger={(props) => <ContentsButton active={props.active} />}
        />
      </div>
    </div>
  );
}
