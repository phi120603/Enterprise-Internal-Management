import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import {
  DraftBulkCreateCardList,
  DraftBulkCreateTable,
} from "@/features/rd/components/draft";
import {
  useDraftBulkCreate,
  validateDraftFileRow,
  useDraftCreateContext,
} from "@/features/rd/hooks/draft";
import {
  mapDraftImportFileRowToRow,
  type DraftImportFileRow,
  type DraftRow,
  draftExcelImportConfig,
} from "@/entities/draft";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { translateKey, translateKeyWithParams, Toast } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./DraftBulkCreatePage.module.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  useNavigationBlocker,
  useBulkCreateIconButton,
  useBulkCreateCardView,
} from "@/hooks/ui";
import { AddRowButton } from "@/components/composite/buttons/add-row-button";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import {
  ExcelExportErrorButton,
  ExcelImportButton,
  ExcelTemplateButton,
} from "@/components/composite/excel";
import { type ExcelImportMeta } from "@/components/composite/excel/ExcelImportButton";
import { buildDraftCollectionSelectOptions } from "@/features/rd/utils";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function DraftBulkCreatePage() {
  const location = useLocation();
  const initialRows = location.state?.rows as DraftImportFileRow[] | undefined;
  const importMeta = location.state?.importMeta as
    | ExcelImportMeta<DraftImportFileRow>
    | undefined;

  return (
    <DraftBulkCreatePageContent
      initialRows={initialRows ?? []}
      importMeta={importMeta}
    />
  );
}

function DraftBulkCreatePageContent({
  initialRows,
  importMeta,
}: {
  initialRows: DraftImportFileRow[];
  importMeta?: ExcelImportMeta<DraftImportFileRow>;
}) {
  const navigate = useNavigate();
  const [currentImportMeta, setCurrentImportMeta] = useState<
    ExcelImportMeta<DraftImportFileRow> | undefined
  >(importMeta);
  const mappedRows: DraftRow[] = initialRows.map(mapDraftImportFileRowToRow);
  const {
    rows,
    updateCell,
    handleBlur,
    addEmptyRow,
    appendRows,
    removeRow,
    replaceRow,
    handleSubmit: submitDraftRows,
    submitting,
    submitErrors,
  } = useDraftBulkCreate(mappedRows);

  const {
    response: collectionResponse,
    loading: loadingCollections,
    error: errorCollections,
  } = useDraftCreateContext();
  const collections = collectionResponse?.collections ?? [];
  const collectionOptions = useMemo(
    () =>
      buildDraftCollectionSelectOptions(errorCollections ? [] : collections),
    [collections, errorCollections],
  );

  const submittedRef = useRef(false);
  const rowsRef = useRef(rows);
  useEffect(() => {
    rowsRef.current = rows;
  });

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

  function handleImportSuccess(
    validRows: DraftImportFileRow[],
    meta: ExcelImportMeta<DraftImportFileRow>,
  ) {
    appendRows(validRows.map(mapDraftImportFileRowToRow));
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

  function handleImportError(meta: ExcelImportMeta<DraftImportFileRow>) {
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
    const successCount = await submitDraftRows(() => {
      submittedRef.current = true;
      Toast.success(
        translateKeyWithParams(CK.bulkCreateSuccessWithCount, { count }),
      );
      navigate(ROUTES.rd.drafts.path);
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
            title={translateKey(RD.draft.pages.bulkCreate)}
            backText={MESSAGES.navigation.backToList.draft}
            backHref={ROUTES.rd.drafts.path}
          />

          {!showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelTemplateButton<DraftImportFileRow>
                config={draftExcelImportConfig}
              />
              <ExcelImportButton<DraftImportFileRow>
                config={draftExcelImportConfig}
                validateRow={validateDraftFileRow}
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
            <ExcelTemplateButton<DraftImportFileRow>
              config={draftExcelImportConfig}
              iconOnly
            />
            <ExcelImportButton<DraftImportFileRow>
              config={draftExcelImportConfig}
              validateRow={validateDraftFileRow}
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
        <DraftBulkCreateCardList
          rows={rows}
          collectionOptions={collectionOptions}
          loadingCollections={loadingCollections}
          onSaveRow={replaceRow}
          onRemoveRow={removeRow}
          submitting={submitting}
        />
      ) : (
        <Card>
          <DraftBulkCreateTable
            rows={rows}
            collectionOptions={collectionOptions}
            loadingCollections={loadingCollections}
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
