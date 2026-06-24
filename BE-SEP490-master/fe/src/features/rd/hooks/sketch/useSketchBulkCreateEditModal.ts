import { useState, useCallback, useMemo, useRef } from "react";
import {
  type SketchRow,
  type FabricCategorySketchRow,
} from "@/entities/sketch";
import { type FieldErrors, type FieldTouched } from "@/types";
import { sketchValidators } from "@/features/rd/utils";
import { useFabricList } from "@/features/tag/hooks/fabric";
import { type FabricCategorySketchSubListHandle } from "../../components/sketch/fabric-category-sketch-sub-list";

function validateAll(data: SketchRow): FieldErrors<SketchRow> {
  const errors: FieldErrors<SketchRow> = {};
  const fields = ["name", "type", "qualify", "draftId", "note"] as const;
  for (const field of fields) {
    const validator = sketchValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) errors[field] = error;
    }
  }
  return errors;
}

type UseSketchBulkCreateEditModalParams = {
  initialData: SketchRow;
  rowIndex: number;
  onSave: (rowIndex: number, data: SketchRow) => void;
  onClose: () => void;
};

type SketchEditableField = Exclude<keyof SketchRow, "fabrics">;

export function useSketchBulkCreateEditModal({
  initialData,
  rowIndex,
  onSave,
  onClose,
}: UseSketchBulkCreateEditModalParams) {
  const [localData, setLocalData] = useState<SketchRow>(initialData);
  const [errors, setErrors] = useState<FieldErrors<SketchRow>>({});
  const [touched, setTouched] = useState<FieldTouched<SketchRow>>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [fabricsEmptyError, setFabricsEmptyError] = useState(false);
  const subListRef = useRef<FabricCategorySketchSubListHandle>(null);

  const { fabrics, loading: loadingFabrics } = useFabricList({ query: {} });
  const fabricOptions = useMemo(
    () =>
      fabrics.map((f: (typeof fabrics)[0]) => ({ value: f.id, label: f.name })),
    [fabrics],
  );

  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  const handleChange = useCallback(
    (field: SketchEditableField, value: string) => {
      setLocalData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!touched[field]) return prev;
        const validator = sketchValidators[field];
        const error = validator ? validator(value) : undefined;
        const next = { ...prev };
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    },
    [touched],
  );

  const handleBlur = useCallback(
    (field: SketchEditableField) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const validator = sketchValidators[field];
        const error = validator
          ? validator(String(localData[field] ?? ""))
          : undefined;
        const next = { ...prev };
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    },
    [localData],
  );

  const handleSave = () => {
    const allErrors = validateAll(localData);
    setTouched({
      name: true,
      type: true,
      qualify: true,
      draftId: true,
      note: true,
    });
    setErrors(allErrors);

    const fabricsValid = subListRef.current?.validate() ?? true;
    const hasFabrics = localData.fabrics.length > 0;
    setFabricsEmptyError(!hasFabrics);

    if (Object.keys(allErrors).length === 0 && fabricsValid && hasFabrics) {
      onSave(rowIndex, localData);
      onClose();
    }
  };

  const handleFabricsChange = useCallback((rows: FabricCategorySketchRow[]) => {
    setLocalData((prev) => ({ ...prev, fabrics: rows }));
    if (rows.length > 0) setFabricsEmptyError(false);
  }, []);

  const handleRequestClose = () => {
    if (isDirty) {
      setShowConfirm(true);
    } else {
      onClose();
    }
  };

  return {
    localData,
    errors,
    touched,
    showConfirm,
    setShowConfirm,
    fabricsEmptyError,
    subListRef,
    fabricOptions,
    loadingFabrics,
    handleChange,
    handleBlur,
    handleFabricsChange,
    handleSave,
    handleRequestClose,
  };
}
