import { useCallback, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import {
  FabricBulkCreateTable,
  FabricBulkCreateCardList,
} from "@/features/tag/components/fabric";
import {
  useFabricBulkCreate,
  validateFabricFileRow,
  useFabricCreateContext,
} from "@/features/tag/hooks/fabric";
import {
  mapFabricImportFileRowToRow,
  type FabricImportFileRow,
  type FabricRow,
  fabricExcelImportConfig,
} from "@/features/tag/entities/fabric";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { LOCALE_KEYS } from "@/locales";
import { translateKey, translateKeyWithParams, Toast } from "@/lib";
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
import styles from "./FabricBulkCreatePage.module.css";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;
const ROUTE_KEYS = LOCALE_KEYS.routes;

export function FabricBulkCreatePage() {
  const location = useLocation();
  const locationState = location.state as Record<string, unknown> | null;
  const initialRows = locationState?.rows as FabricImportFileRow[] | undefined;
  const importMeta = locationState?.importMeta as
    | ExcelImportMeta<FabricImportFileRow>
    | undefined;
  const returnTo =
    typeof locationState?.returnTo === "string" ? locationState.returnTo : null;
  const returnToState = locationState?.returnToState as
    | Record<string, unknown>
    | null
    | undefined;

  return (
    <FabricBulkCreatePageContent
      initialRows={initialRows ?? []}
      importMeta={importMeta}
      returnTo={returnTo}
      returnToState={returnToState}
    />
  );
}

function FabricBulkCreatePageContent({
  initialRows,
  importMeta,
  returnTo,
  returnToState,
}: {
  initialRows: FabricImportFileRow[];
  importMeta?: ExcelImportMeta<FabricImportFileRow>;
  returnTo?: string | null;
  returnToState?: Record<string, unknown> | null;
}) {
  const navigate = useNavigate();
  useFabricCreateContext();
  const isCreateSketchReturn = returnTo === ROUTES.rd.createSketch.path;
  const isSketchReturn =
    returnTo === ROUTES.rd.sketches.path ||
    returnTo?.startsWith(`${ROUTES.rd.root.path}/sketch`) === true;
  const backText = isCreateSketchReturn
    ? `${translateKey(CK.backAction)} ${translateKey(ROUTE_KEYS.rd.createSketch).toLowerCase()}`
    : isSketchReturn
      ? MESSAGES.navigation.backToList.sketch
      : MESSAGES.navigation.backToList.fabric;
  const [currentImportMeta, setCurrentImportMeta] = useState<
    ExcelImportMeta<FabricImportFileRow> | undefined
  >(importMeta);
  const mappedRows: FabricRow[] = initialRows.map(mapFabricImportFileRowToRow);

  const {
    rows,
    updateCell,
    handleBlur,
    addEmptyRow,
    appendRows,
    removeRow,
    replaceRow,
    handleSubmit: submitFabricRows,
    submitting,
    submitErrors,
  } = useFabricBulkCreate(mappedRows);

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

  function handleImportSuccess(
    validRows: FabricImportFileRow[],
    meta: ExcelImportMeta<FabricImportFileRow>,
  ) {
    appendRows(validRows.map(mapFabricImportFileRowToRow));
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

  function handleImportError(meta: ExcelImportMeta<FabricImportFileRow>) {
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
    const successCount = await submitFabricRows(() => {
      submittedRef.current = true;
      Toast.success(
        translateKeyWithParams(CK.bulkCreateSuccessWithCount, { count }),
      );
      navigate(returnTo ?? ROUTES.fabricCategory.fabrics.path, {
        state: returnToState ?? undefined,
      });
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
            title={translateKey(TAG.fabric.pages.bulkCreate)}
            backText={backText}
            backHref={returnTo ?? ROUTES.fabricCategory.fabrics.path}
          />

          {!showIconButton && (
            <div className={styles.secondaryActions}>
              {/* <ExcelTemplateButton<FabricImportFileRow>
                config={fabricExcelImportConfig}
              />
              <ExcelImportButton<FabricImportFileRow>
                config={fabricExcelImportConfig}
                validateRow={validateFabricFileRow}
                onSuccess={handleImportSuccess}
                onError={handleImportError}
                disabled={submitting}
              /> */}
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
            <ExcelTemplateButton<FabricImportFileRow>
              config={fabricExcelImportConfig}
              iconOnly
            />
            <ExcelImportButton<FabricImportFileRow>
              config={fabricExcelImportConfig}
              validateRow={validateFabricFileRow}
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
        <FabricBulkCreateCardList
          rows={rows}
          onSaveRow={replaceRow}
          onRemoveRow={removeRow}
          submitting={submitting}
        />
      ) : (
        <Card>
          <FabricBulkCreateTable
            rows={rows}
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
