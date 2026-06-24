import { VendorForm } from "@/features/system/components/vendor";
import { useUpdateVendorMutation } from "@/features/system/hooks/vendor/mutation/vendor";
import { useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { mapVendorDomainToForm, type VendorFormData } from "@/entities/vendor";
import styles from "./UpdateVendorPage.module.css";
import { useVendorUpdateContext } from "@/features/system/hooks/vendor";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapUpdateVendorStatusWarningCode,
  mapVendorDetailError,
  mapUpdateVendorError,
} from "@/features/system/utils/vendor";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { useDirtyFormNavigation } from "@/hooks/ui";

const BOD = LOCALE_KEYS.bod;

export function UpdateVendorPage() {
  const { id } = useParams<{ id: string }>();

  const { response, loading, error } = useVendorUpdateContext({ id: id ?? "" });
  const vendor = response?.vendor ?? null;
  const [apiError, setApiError] = useState<string | undefined>();
  const [statusWarning, setStatusWarning] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const errorMessage = error ? mapVendorDetailError(error) : undefined;

  const initialVendorFormValues = useMemo(
    () => (vendor ? mapVendorDomainToForm(vendor) : undefined),
    [vendor],
  );

  const updateVendorMutation = useUpdateVendorMutation();
  const statusLocked = !(response?.canUpdateStatus ?? true);
  const statusLockMessage = useMemo(() => {
    if (!response?.canUpdateStatus) {
      if (response?.hasActiveRecords) {
        return translateKey(BOD.vendor.errors.statusUpdateHasActiveRecords);
      }
      if (!response?.isPermittedToUpdateStatus) {
        return translateKey(BOD.vendor.errors.statusUpdatePermissionDenied);
      }

      return translateKey(BOD.vendor.errors.statusUpdateLocked);
    }

    return undefined;
  }, [response]);

  const handleSubmit = async (data: VendorFormData) => {
    setApiError(undefined);
    setStatusWarning(undefined);

    try {
      const result = await updateVendorMutation.mutateAsync({
        id: id!,
        data,
        originalStatus: initialVendorFormValues?.status ?? data.status,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);

      if (result.statusUpdateApplied === false) {
        setStatusWarning(
          mapUpdateVendorStatusWarningCode(result.statusWarningCode) ??
            translateKey(BOD.vendor.errors.statusUpdateFailed),
        );
        return;
      }

      setRedirectTarget({ path: ROUTES.system.vendorDetail.to(id!) });
    } catch (err) {
      const message = mapUpdateVendorError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.system.vendors.path}
        backText={MESSAGES.navigation.backToList.vendor}
        message={translateKey(BOD.vendor.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(BOD.vendor.pages.update)}
          backText={MESSAGES.navigation.backToDetail.vendor}
          backHref={ROUTES.system.vendorDetail.path.replace(":id", id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!vendor}
        emptyMessage={translateKey(BOD.vendor.errors.notFound)}
      >
        <VendorForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialVendorFormValues!}
          onSubmit={handleSubmit}
          pending={updateVendorMutation.isPending}
          apiError={apiError}
          statusLocked={statusLocked}
          statusLockMessage={statusLockMessage}
          statusWarning={statusWarning}
          onClearApiError={() => {
            setApiError(undefined);
            setStatusWarning(undefined);
          }}
          onDirtyChange={setIsFormDirty}
        />
      </DataState>
    </section>
  );
}
