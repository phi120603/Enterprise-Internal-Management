import { InvoiceForm } from "@/features/accounting/components/invoice";
import { useUpdateInvoiceMutation } from "@/features/accounting/hooks/mutation/invoice";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  mapInvoiceDomainToForm,
  type InvoiceFormData,
} from "@/features/accounting/entities/invoice";
import styles from "./UpdateInvoicePage.module.css";
import { useInvoiceDetail } from "@/features/accounting/hooks/invoice";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapInvoiceDetailError,
  mapUpdateInvoiceError,
} from "@/features/accounting/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";

const ACC = LOCALE_KEYS.accounting;

export function UpdateInvoicePage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const { invoice, loading, error } = useInvoiceDetail({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const errorMessage = error ? mapInvoiceDetailError(error) : undefined;

  const initialInvoiceFormValues = useMemo(
    () => (invoice ? mapInvoiceDomainToForm(invoice) : undefined),
    [invoice],
  );

  const updateInvoiceMutation = useUpdateInvoiceMutation();

  const handleSubmit = async (data: InvoiceFormData) => {
    setApiError(undefined);

    try {
      await updateInvoiceMutation.mutateAsync({
        id: id!,
        data,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      navigate(ROUTES.accounting.invoiceDetail.path.replace(":id", id!));
    } catch (err) {
      const message = mapUpdateInvoiceError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.accounting.invoices.path}
        backText={MESSAGES.navigation.backToList.invoice}
        message={translateKey(ACC.invoice.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(ACC.invoice.pages.update)}
          backText={MESSAGES.navigation.backToDetail.invoice}
          backHref={ROUTES.accounting.invoiceDetail.path.replace(":id", id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!invoice}
        emptyMessage={translateKey(ACC.invoice.errors.notFound)}
      >
        <InvoiceForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialInvoiceFormValues!}
          onSubmit={handleSubmit}
          pending={updateInvoiceMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
        />
      </DataState>
    </section>
  );
}
