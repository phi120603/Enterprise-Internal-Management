import { forwardRef, useImperativeHandle } from "react";
import { useLocation } from "react-router-dom";
import { AddRowButton } from "@/components/composite/buttons/add-row-button";
import { AddDataButton } from "@/components/composite/buttons/add-data-button";
import { Card } from "@/components/ui/card";
import { type SelectOption } from "@/components/composite/select-field";
import { type FabricCategorySketchRow } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ROUTES } from "@/data/config/routing/routes";
import {
  useBulkCreateCardView,
  useBulkCreateIconButton,
} from "@/hooks/ui/breakpoint";
import { useFabricCategorySketchSubList } from "@/features/rd/hooks/sketch";
import { FabricCategorySketchTable } from "./fabric-category-sketch-table";
import { FabricCategorySketchCardList } from "./fabric-category-sketch-card-list";
import styles from "./FabricCategorySketchSubList.module.css";

const RD = LOCALE_KEYS.rd;

export type FabricCategorySketchSubListHandle = {
  validate: () => boolean;
};

type FabricCategorySketchSubListProps = {
  rows: FabricCategorySketchRow[];
  onChange: (rows: FabricCategorySketchRow[]) => void;
  fabricOptions: SelectOption<string>[];
  loadingFabrics?: boolean;
  disabled?: boolean;
};

export const FabricCategorySketchSubList = forwardRef<
  FabricCategorySketchSubListHandle,
  FabricCategorySketchSubListProps
>(function FabricCategorySketchSubList(
  { rows, onChange, fabricOptions, loadingFabrics = false, disabled = false },
  ref,
) {
  const {
    errors,
    touched,
    validateAll,
    handleFieldChange,
    handleBlur,
    handleAddRow,
    handleRemoveRow,
    handleSaveRow,
  } = useFabricCategorySketchSubList({ rows, onChange });

  const showCardView = useBulkCreateCardView();
  const showIconButton = useBulkCreateIconButton();
  const location = useLocation();
  const locationState = location.state as Record<string, unknown> | null;

  useImperativeHandle(ref, () => ({ validate: validateAll }), [validateAll]);

  return (
    <Card title={translateKey(RD.sketch.labels.fabricCategories)}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <AddDataButton
            to={ROUTES.fabricCategory.bulkCreateFabric.path}
            state={{
              returnTo: location.pathname,
              returnToState: {
                ...(locationState ?? {}),
                refreshFabrics: true,
              },
            }}
            className={styles.bulkCreateButton}
            label={translateKey(RD.sketch.labels.createFabricCategory)}
            iconOnly={showIconButton}
            disabled={disabled}
          />
        </div>

        {showCardView ? (
          <FabricCategorySketchCardList
            rows={rows}
            errors={errors}
            touched={touched}
            onSaveRow={handleSaveRow}
            onRemoveRow={handleRemoveRow}
            fabricOptions={fabricOptions}
            loadingFabrics={loadingFabrics}
            disabled={disabled}
          />
        ) : (
          <FabricCategorySketchTable
            rows={rows}
            errors={errors}
            touched={touched}
            onFieldChange={handleFieldChange}
            onBlur={handleBlur}
            onRemoveRow={handleRemoveRow}
            fabricOptions={fabricOptions}
            loadingFabrics={loadingFabrics}
            disabled={disabled}
          />
        )}

        <div className={styles.addButtonRow}>
          <AddRowButton
            label={translateKey(RD.sketch.labels.addFabricCategory)}
            onClick={handleAddRow}
            disabled={disabled}
          />
        </div>
      </div>
    </Card>
  );
});
