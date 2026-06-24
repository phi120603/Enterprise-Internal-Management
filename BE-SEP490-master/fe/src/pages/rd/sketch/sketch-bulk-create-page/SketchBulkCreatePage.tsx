import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { AddRowButton } from "@/components/composite/buttons/add-row-button";
import {
  ExcelExportErrorButton,
  ExcelImportButton,
  ExcelTemplateButton,
} from "@/components/composite/excel";
import { type ExcelImportMeta } from "@/components/composite/excel/ExcelImportButton";
import { SketchBulkCreateCardList } from "@/features/rd/components/sketch";
import {
  useSketchBulkCreate,
  useSketchCreateContext,
  validateSketchFileRow,
} from "@/features/rd/hooks/sketch";
import {
  mapSketchImportFileRowToRow,
  type SketchImportFileRow,
  type SketchRow,
  sketchExcelImportConfig,
} from "@/entities/sketch";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { LOCALE_KEYS } from "@/locales";
import { translateKey, translateKeyWithParams, Toast } from "@/lib";
import styles from "./SketchBulkCreatePage.module.css";
import { useCallback, useMemo, useRef, useState } from "react";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { useNavigationBlocker, useBulkCreateIconButton } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function SketchBulkCreatePage() {
  const location = useLocation();
  const initialRows = location.state?.rows as SketchRow[] | undefined;
  const importMeta = location.state?.importMeta as
    | ExcelImportMeta<SketchImportFileRow>
    | undefined;

  return (
    <SketchBulkCreatePageContent
      initialRows={initialRows ?? []}
      importMeta={importMeta}
    />
  );
}

function SketchBulkCreatePageContent({
  initialRows,
  importMeta,
}: {
  initialRows: SketchRow[];
  importMeta?: ExcelImportMeta<SketchImportFileRow>;
}) {
  const navigate = useNavigate();
  const [currentImportMeta, setCurrentImportMeta] = useState<
    ExcelImportMeta<SketchImportFileRow> | undefined
  >(importMeta);
  const {
    response: contextResponse,
    loading: loadingDrafts,
    error,
  } = useSketchCreateContext();
  const normalizedDrafts = error ? [] : (contextResponse?.drafts ?? []);
  const draftOptions = useMemo(
    () =>
      normalizedDrafts.map((draft) => ({
        value: draft.id,
        label: draft.name,
      })),
    [normalizedDrafts],
  );

  const {
    rows,
    addEmptyRow,
    appendRows,
    removeRow,
    replaceRow,
    handleSubmit,
    submitting,
    submitErrors,
  } = useSketchBulkCreate(initialRows);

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

  function handleImportSuccess(
    validRows: SketchImportFileRow[],
    meta: ExcelImportMeta<SketchImportFileRow>,
  ) {
    appendRows(validRows.map(mapSketchImportFileRowToRow));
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

  function handleImportError(meta: ExcelImportMeta<SketchImportFileRow>) {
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
    const successCount = await handleSubmit(() => {
      submittedRef.current = true;
      Toast.success(
        translateKeyWithParams(CK.bulkCreateSuccessWithCount, { count }),
      );
      navigate(ROUTES.rd.sketches.path);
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
            title={translateKey(RD.sketch.pages.bulkCreate)}
            backText={MESSAGES.navigation.backToList.sketch}
            backHref={ROUTES.rd.sketches.path}
          />

          {!showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelTemplateButton<SketchImportFileRow>
                config={sketchExcelImportConfig}
              />
              <ExcelImportButton<SketchImportFileRow>
                config={sketchExcelImportConfig}
                validateRow={validateSketchFileRow}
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
            <ExcelTemplateButton<SketchImportFileRow>
              config={sketchExcelImportConfig}
              iconOnly
            />
            <ExcelImportButton<SketchImportFileRow>
              config={sketchExcelImportConfig}
              validateRow={validateSketchFileRow}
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

      <Card>
        <SketchBulkCreateCardList
          rows={rows}
          draftOptions={draftOptions}
          loadingDraftOptions={loadingDrafts}
          onSaveRow={replaceRow}
          onRemoveRow={removeRow}
          submitting={submitting}
        />
      </Card>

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
