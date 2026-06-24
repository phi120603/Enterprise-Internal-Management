import { useState, useCallback } from "react";
import {
  type FabricCategorySketchRow,
  EMPTY_FABRIC_CATEGORY_SKETCH_ROW,
} from "@/entities/sketch";
import {
  type FabricCategorySketchRowErrors,
  type FabricCategorySketchRowTouched,
  validateFabricSketchRow,
} from "@/features/rd/utils";

type UseFabricCategorySketchSubListProps = {
  rows: FabricCategorySketchRow[];
  onChange: (rows: FabricCategorySketchRow[]) => void;
};

export function useFabricCategorySketchSubList({
  rows,
  onChange,
}: UseFabricCategorySketchSubListProps) {
  const [errors, setErrors] = useState<FabricCategorySketchRowErrors[]>(() =>
    rows.map(validateFabricSketchRow),
  );
  const [touched, setTouched] = useState<FabricCategorySketchRowTouched[]>(() =>
    rows.map(() => ({})),
  );

  const validateAll = useCallback((): boolean => {
    const allErrors = rows.map(validateFabricSketchRow);
    setErrors(allErrors);
    setTouched(
      rows.map(() => ({
        fabricCategoryId: true,
        quantity: true,
        unit: true,
        qualify: true,
      })),
    );
    return allErrors.every((e) => Object.keys(e).length === 0);
  }, [rows]);

  const handleFieldChange = useCallback(
    (rowIndex: number, field: keyof FabricCategorySketchRow, value: string) => {
      const next = rows.map((r, i) =>
        i === rowIndex ? { ...r, [field]: value } : r,
      );
      onChange(next);

      setErrors((prev) => {
        const nextErrors = [...prev];
        const rowTouched = touched[rowIndex];
        if (rowTouched?.[field as keyof FabricCategorySketchRowTouched]) {
          nextErrors[rowIndex] = validateFabricSketchRow(next[rowIndex]);
        }
        return nextErrors;
      });
    },
    [rows, onChange, touched],
  );

  const handleBlur = useCallback(
    (rowIndex: number, field: keyof FabricCategorySketchRowTouched) => {
      setTouched((prev) => {
        const nextTouched = [...prev];
        nextTouched[rowIndex] = { ...nextTouched[rowIndex], [field]: true };
        return nextTouched;
      });
      setErrors((prev) => {
        const nextErrors = [...prev];
        nextErrors[rowIndex] = validateFabricSketchRow(rows[rowIndex]);
        return nextErrors;
      });
    },
    [rows],
  );

  const handleAddRow = useCallback(() => {
    const next = [...rows, { ...EMPTY_FABRIC_CATEGORY_SKETCH_ROW }];
    onChange(next);
    setErrors((prev) => [...prev, {}]);
    setTouched((prev) => [...prev, {}]);
  }, [rows, onChange]);

  const handleRemoveRow = useCallback(
    (rowIndex: number) => {
      onChange(rows.filter((_, i) => i !== rowIndex));
      setErrors((prev) => prev.filter((_, i) => i !== rowIndex));
      setTouched((prev) => prev.filter((_, i) => i !== rowIndex));
    },
    [rows, onChange],
  );

  const handleSaveRow = useCallback(
    (rowIndex: number, updatedRow: FabricCategorySketchRow) => {
      const next = rows.map((r, i) => (i === rowIndex ? updatedRow : r));
      onChange(next);
      setErrors((prev) => {
        const nextErrors = [...prev];
        nextErrors[rowIndex] = validateFabricSketchRow(updatedRow);
        return nextErrors;
      });
      setTouched((prev) => {
        const nextTouched = [...prev];
        nextTouched[rowIndex] = {};
        return nextTouched;
      });
    },
    [rows, onChange],
  );

  return {
    errors,
    touched,
    validateAll,
    handleFieldChange,
    handleBlur,
    handleAddRow,
    handleRemoveRow,
    handleSaveRow,
  };
}
