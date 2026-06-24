import { VendorForm } from "@/features/system/components/vendor";
import { useCreateVendorMutation } from "@/features/system/hooks/vendor/mutation/vendor";
import { useVendorCreateContext } from "@/features/system/hooks/vendor";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { type VendorFormData } from "@/entities/vendor";
import styles from "./CreateVendorPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useState } from "react";
import { mapCreateVendorError } from "@/features/system/utils/vendor";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { DataState } from "@/components/states/DataState";

const BOD = LOCALE_KEYS.bod;

export function CreateVendorPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createVendorMutation = useCreateVendorMutation();
  const { loading: contextLoading, error: contextError } =
    useVendorCreateContext();

  const handleSubmit = async (data: VendorFormData) => {
    setApiError(undefined);

    try {
      const newVendor = await createVendorMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.VENDOR_FORM);
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.system.vendorDetail.to(newVendor.id) });
    } catch (err) {
      const message = mapCreateVendorError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(BOD.vendor.pages.create)}
          backText={MESSAGES.navigation.backToList.vendor}
          backHref={ROUTES.system.vendors.path}
        />
      </div>

      <DataState loading={contextLoading} error={!!contextError}>
        <VendorForm
          mode={DATA_FORM_MODES.create}
          onSubmit={handleSubmit}
          pending={createVendorMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
        />
      </DataState>
    </section>
  );
}
