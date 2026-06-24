import { useState, useMemo } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  mapPermDetailToForm,
  mapPermFormToUpdateDto,
  type PermFormData,
  type PermDetailDomain,
} from "@/features/system/entities/perm";
import { mapPermItemDomainToUi } from "@/features/system/entities/perm-item";
import { useUpdatePermissionMutation } from "@/features/system/hooks/mutation/perm";
import { PermUpdateForm } from "./perm-update-form";

type Props = {
  open: boolean;
  onClose: () => void;
  permId: string;
  permName: string;
  permDescription: string;
  detail: PermDetailDomain;
};

const PERM = LOCALE_KEYS.system.perm;
const CK = LOCALE_KEYS.common;

export function PermUpdateModal({
  open,
  onClose,
  permId,
  permName,
  permDescription,
  detail,
}: Props) {
  const [apiError, setApiError] = useState<string | undefined>();
  const isFullScreen = useModalFullScreen();
  const updateMutation = useUpdatePermissionMutation();

  const { resetDirty, handleRequestClose, handleDirtyChange } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onBeforeClose: () => setApiError(undefined),
    });

  const initialValues = useMemo<PermFormData>(
    () => mapPermDetailToForm(detail, permDescription),
    [detail, permDescription],
  );

  const permItems = useMemo(
    () => detail.permItems.map(mapPermItemDomainToUi),
    [detail],
  );

  async function handleSubmit(data: PermFormData) {
    setApiError(undefined);
    try {
      await updateMutation.mutateAsync({
        id: permId,
        data: mapPermFormToUpdateDto(data),
      });
      Toast.success(translateKey(CK.updateSuccess));
      resetDirty();
      onClose();
    } catch {
      setApiError(translateKey(PERM.errors.updateFailed));
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={permName}
      width={MODAL_WIDTH.xl}
      fullScreen={isFullScreen}
    >
      <PermUpdateForm
        initialValues={initialValues}
        permItems={permItems}
        onSubmit={handleSubmit}
        pending={updateMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
      />
    </Modal>
  );
}
