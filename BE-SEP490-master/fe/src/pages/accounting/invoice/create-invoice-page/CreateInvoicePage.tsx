import { InvoiceForm } from "@/features/accounting/components/invoice";
import { useCreateInvoiceMutation } from "@/features/accounting/hooks/mutation/invoice";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { type InvoiceFormData } from "@/features/accounting/entities/invoice";
import styles from "./CreateInvoicePage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useState } from "react";
import { mapCreateInvoiceError } from "@/features/accounting/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

const ACC = LOCALE_KEYS.accounting;

export function CreateInvoicePage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | undefined>();
  const createInvoiceMutation = useCreateInvoiceMutation();

  const handleSubmit = async (data: InvoiceFormData) => {
    setApiError(undefined);

    try {
      const newInvoice = await createInvoiceMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.INVOICE_FORM);
      navigate(ROUTES.accounting.invoiceDetail.to(newInvoice.id));
    } catch (err) {
      const message = mapCreateInvoiceError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(ACC.invoice.pages.create)}
          backText={MESSAGES.navigation.backToList.invoice}
          backHref={ROUTES.accounting.invoices.path}
        />
      </div>

      <InvoiceForm
        mode={DATA_FORM_MODES.create}
        onSubmit={handleSubmit}
        pending={createInvoiceMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
      />
    </section>
  );
}
