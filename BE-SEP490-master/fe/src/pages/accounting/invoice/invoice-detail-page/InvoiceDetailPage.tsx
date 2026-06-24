import { useParams } from "react-router-dom";
import { useInvoiceDetail } from "@/features/accounting/hooks/invoice";
import { InvoiceDetail } from "@/features/accounting/components/invoice";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./InvoiceDetailPage.module.css";
import { mapInvoiceDetailError } from "@/features/accounting/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapInvoiceDetailDomainToUi } from "@/features/accounting/entities/invoice";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const ACC = LOCALE_KEYS.accounting;

export function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { invoice, loading, error } = useInvoiceDetail({ id: id ?? "" });
  const errorMessage = error ? mapInvoiceDetailError(error) : undefined;
  const invoiceUi = useMemo(
    () => (invoice ? mapInvoiceDetailDomainToUi(invoice) : undefined),
    [invoice],
  );
  const showIconButton = useIconButton();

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
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(ACC.invoice.pages.detail)}
            backText={MESSAGES.navigation.backToList.invoice}
            backHref={ROUTES.accounting.invoices.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.accounting.updateInvoice.path.replace(":id", id)}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.accounting.updateInvoice.path.replace(":id", id)}
                  iconOnly
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!invoice}
        emptyMessage={translateKey(ACC.invoice.errors.notFound)}
      >
        <InvoiceDetail invoiceUi={invoiceUi!} />
      </DataState>
    </section>
  );
}
