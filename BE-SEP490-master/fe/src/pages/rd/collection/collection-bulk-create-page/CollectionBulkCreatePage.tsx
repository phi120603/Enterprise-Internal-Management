import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import {
  CollectionBulkCreateTable,
  CollectionBulkCreateCardList,
} from "@/features/rd/components/collection";
import {
  useCollectionCreateContext,
  useCollectionBulkCreate,
  validateCollectionFileRow,
} from "@/features/rd/hooks/collection";
import {
  mapCollectionImportFileRowToRow,
  type CollectionImportFileRow,
  type CollectionRow,
  collectionExcelImportConfig,
} from "@/entities/collection";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { LOCALE_KEYS } from "@/locales";
import { translateKey, translateKeyWithParams, Toast } from "@/lib";
import styles from "./CollectionBulkCreatePage.module.css";
import { useCallback, useMemo, useRef, useState } from "react";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { AddRowButton } from "@/components/composite/buttons/add-row-button";
import {
  ExcelExportErrorButton,
  ExcelImportButton,
  ExcelTemplateButton,
} from "@/components/composite/excel";
import { type ExcelImportMeta } from "@/components/composite/excel/ExcelImportButton";
import {
  useNavigationBlocker,
  useBulkCreateIconButton,
  useBulkCreateCardView,
} from "@/hooks/ui";
import { buildPlanSelectOptions } from "@/features/rd/utils";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function CollectionBulkCreatePage() {
  const location = useLocation();
  const initialRows = location.state?.rows as
    | CollectionImportFileRow[]
    | undefined;
  const importMeta = location.state?.importMeta as
    | ExcelImportMeta<CollectionImportFileRow>
    | undefined;

  return (
    <CollectionBulkCreatePageContent
      initialRows={initialRows ?? []}
      importMeta={importMeta}
    />
  );
}

function CollectionBulkCreatePageContent({
  initialRows,
  importMeta,
}: {
  initialRows: CollectionImportFileRow[];
  importMeta?: ExcelImportMeta<CollectionImportFileRow>;
}) {
  const navigate = useNavigate();
  const [currentImportMeta, setCurrentImportMeta] = useState<
    ExcelImportMeta<CollectionImportFileRow> | undefined
  >(importMeta);
  const mappedRows: CollectionRow[] = initialRows.map(
    mapCollectionImportFileRowToRow,
  );
  const {
    rows,
    updateCell,
    handleBlur,
    addEmptyRow,
    appendRows,
    removeRow,
    replaceRow,
    handleSubmit: submitCollectionRows,
    submitting,
    submitErrors,
  } = useCollectionBulkCreate(mappedRows);

  const submittedRef = useRef(false);
  const rowsRef = useRef(rows);
  rowsRef.current = rows;

  useNavigationBlocker({
    when: useCallback(
      () => rowsRef.current.length > 0 && !submittedRef.current,
      [],
    ),
  });

  const importStageErrors = useMemo(
    () => [
      ...(currentImportMeta?.errors ?? []),
      ...(currentImportMeta?.businessValidationErrors ?? []),
    ],
    [currentImportMeta],
  );

  const showIconButton = useBulkCreateIconButton();
  const showCardView = useBulkCreateCardView();

  const createContextQuery = useCollectionCreateContext();
  const plans = createContextQuery.response?.designPlans ?? [];
  const loadingPlans = createContextQuery.loading;
  const errorPlans = createContextQuery.error;

  const planOptions = useMemo(
    () => buildPlanSelectOptions(errorPlans ? [] : plans),
    [plans, errorPlans],
  );

  function handleImportSuccess(
    validRows: CollectionImportFileRow[],
    meta: ExcelImportMeta<CollectionImportFileRow>,
  ) {
    appendRows(validRows.map(mapCollectionImportFileRowToRow));
    setCurrentImportMeta(meta);

    if (validRows.length > 0) {
      Toast.success(
        translateKeyWithParams(CK.importSuccessWithCount, {
          count: validRows.length,
        }),
      );
    }

    const failedCount = meta.invalidRows.length;
    if (failedCount > 0) {
      Toast.error(
        translateKeyWithParams(CK.importFailedWithCount, {
          count: failedCount,
        }),
      );
    }
  }

  function handleImportError(meta: ExcelImportMeta<CollectionImportFileRow>) {
    setCurrentImportMeta(meta);

    const failedCount = meta.rawRows.length;
    if (failedCount > 0) {
      Toast.error(
        translateKeyWithParams(CK.importFailedWithCount, {
          count: failedCount,
        }),
      );
    } else {
      Toast.error(translateKey(CK.importFailedCheckErrorFile));
    }
  }

  async function onSubmit() {
    const count = rows.length;
    const successCount = await submitCollectionRows(() => {
      submittedRef.current = true;
      Toast.success(
        translateKeyWithParams(CK.bulkCreateSuccessWithCount, { count }),
      );
      navigate(ROUTES.rd.collections.path);
    });

    if (successCount > 0 && successCount < count) {
      Toast.success(
        translateKeyWithParams(CK.bulkCreateSuccessWithCount, {
          count: successCount,
        }),
      );
    }
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(RD.collection.pages.bulkCreate)}
            backText={MESSAGES.navigation.backToList.collection}
            backHref={ROUTES.rd.collections.path}
          />

          {!showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelTemplateButton<CollectionImportFileRow>
                config={collectionExcelImportConfig}
              />
              <ExcelImportButton<CollectionImportFileRow>
                config={collectionExcelImportConfig}
                validateRow={validateCollectionFileRow}
                onSuccess={handleImportSuccess}
                onError={handleImportError}
                disabled={submitting}
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddRowButton onClick={addEmptyRow} disabled={submitting} />
            </div>
          )}

          {!showIconButton &&
            currentImportMeta &&
            importStageErrors.length > 0 && (
              <div className={styles.tableActions}>
                <ExcelExportErrorButton
                  rows={currentImportMeta.rawRows}
                  errors={importStageErrors}
                  filename={currentImportMeta.errorFilename}
                />
              </div>
            )}
        </div>
      </div>

      {showIconButton && (
        <div className={styles.xsActionRow}>
          <div className={styles.xsActionsLeft}>
            <ExcelTemplateButton<CollectionImportFileRow>
              config={collectionExcelImportConfig}
              iconOnly
            />
            <ExcelImportButton<CollectionImportFileRow>
              config={collectionExcelImportConfig}
              validateRow={validateCollectionFileRow}
              onSuccess={handleImportSuccess}
              onError={handleImportError}
              disabled={submitting}
              iconOnly
            />
          </div>
          <div className={styles.xsActionsRight}>
            {currentImportMeta && importStageErrors.length > 0 && (
              <ExcelExportErrorButton
                rows={currentImportMeta.rawRows}
                errors={importStageErrors}
                filename={currentImportMeta.errorFilename}
                iconOnly
              />
            )}
            <AddRowButton
              onClick={addEmptyRow}
              disabled={submitting}
              iconOnly
            />
          </div>
        </div>
      )}

      {submitErrors.length > 0 && (
        <Alert variant={ALERT_VARIANTS.error}>
          {submitErrors.map((error) => (
            <div key={`${error.row}-${error.message}`}>
              #{error.row}: {error.message}
            </div>
          ))}
        </Alert>
      )}

      {showCardView ? (
        <CollectionBulkCreateCardList
          rows={rows}
          planOptions={planOptions}
          loadingPlans={loadingPlans}
          onSaveRow={replaceRow}
          onRemoveRow={removeRow}
          submitting={submitting}
        />
      ) : (
        <Card>
          <CollectionBulkCreateTable
            rows={rows}
            planOptions={planOptions}
            loadingPlans={loadingPlans}
            onCellChange={updateCell}
            onCellBlur={handleBlur}
            onRemoveRow={removeRow}
            submitting={submitting}
          />
        </Card>
      )}

      <div className={styles.submitSection}>
        <SubmitActionButton
          onClick={onSubmit}
          loading={submitting}
          disabled={submitting || rows.length === 0}
        >
          {translateKey(CK.save)} ({rows.length})
        </SubmitActionButton>
      </div>
    </section>
  );
}
