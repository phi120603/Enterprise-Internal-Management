import { useState, useMemo } from "react";
import { usePermDetail } from "@/features/system/hooks/perm";
import { mapPermItemDomainToUi } from "@/features/system/entities/perm-item";
import { DataState } from "@/components/states/DataState";
import { LOADING_MODE } from "@/components/states/loading-state";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PermMatrix } from "./perm-matrix";
import { PermUpdateModal } from "./perm-update-modal";
import styles from "./PermDetailContent.module.css";

type Props = {
  permId: string;
  permName: string;
  permDescription: string;
  canUpdate: boolean;
};

const PERM = LOCALE_KEYS.system.perm;

export function PermDetailContent({
  permId,
  permName,
  permDescription,
  canUpdate,
}: Props) {
  const { detail, loading, error } = usePermDetail({ id: permId });
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);

  const permItems = useMemo(
    () => detail?.permItems.map(mapPermItemDomainToUi) ?? [],
    [detail],
  );

  return (
    <>
      {detail && isUpdateOpen && (
        <PermUpdateModal
          open={isUpdateOpen}
          onClose={() => setIsUpdateOpen(false)}
          permId={permId}
          permName={permName}
          permDescription={permDescription}
          detail={detail}
        />
      )}
      <DataState
        loading={loading}
        loadingMode={LOADING_MODE.compact}
        error={!!error}
        errorMessage={translateKey(PERM.errors.loadDetailFailed)}
        isEmpty={!loading && !error && permItems.length === 0}
        emptyMessage={translateKey(PERM.errors.emptyList)}
      >
        <div className={styles.actions}>
          <EditDataButton
            onClick={() => setIsUpdateOpen(true)}
            disabled={!canUpdate}
            label={translateKey(PERM.actions.update)}
          />
        </div>
        <PermMatrix permItems={permItems} />
      </DataState>
    </>
  );
}
