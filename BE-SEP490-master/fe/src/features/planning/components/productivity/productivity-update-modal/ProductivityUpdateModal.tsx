import { useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  mapProductivityDtoToForm,
  type ProductivityDto,
  type ProductivityFormData,
} from "../../../entities/productivity";
import { useUpdateProductivityMutation } from "../../../hooks/mutation/productivity";
import { mapUpdateProductivityError } from "../../../utils/map-error";
import { ProductivityUpdateForm } from "./productivity-update-form";

type ProductivityUpdateModalProps = {
  phaseId: string;
  productivity: ProductivityDto;
  open: boolean;
  onClose: () => void;
};

const SK = LOCALE_KEYS.setting;

export function ProductivityUpdateModal({
  phaseId,
  productivity,
  open,
  onClose,
}: ProductivityUpdateModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const isFullScreen = useModalFullScreen();
  const updateMutation = useUpdateProductivityMutation();
  const { resetDirty, handleRequestClose, handleDirtyChange } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onBeforeClose: () => setApiError(undefined),
    });

  const initialValues = useMemo<ProductivityFormData>(
    () => mapProductivityDtoToForm(productivity),
    [productivity],
  );

  async function handleSubmit(data: ProductivityFormData) {
    setApiError(undefined);

    try {
      await updateMutation.mutateAsync({
        id: productivity.id,
        phaseId,
        data,
      });
      Toast.success(translateKey(SK.productivityUpdateSuccess));
      resetDirty();
      onClose();
    } catch (e) {
      Toast.error(mapUpdateProductivityError(e));
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(SK.productivitySectionTitle)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <ProductivityUpdateForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={updateMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
      />
    </Modal>
  );
}
