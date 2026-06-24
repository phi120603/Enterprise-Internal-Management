import { useState, useCallback } from "react";
import { type FabricCategorySketchRow } from "@/entities/sketch";
import {
  type FabricCategorySketchRowErrors,
  type FabricCategorySketchRowTouched,
  validateFabricSketchRow,
} from "@/features/rd/utils";

type UseFabricCategorySketchEditModalParams = {
  initialData: FabricCategorySketchRow;
  rowIndex: number;
  onSave: (rowIndex: number, updatedRow: FabricCategorySketchRow) => void;
  onClose: () => void;
};

export function useFabricCategorySketchEditModal({
  initialData,
  rowIndex,
  onSave,
  onClose,
}: UseFabricCategorySketchEditModalParams) {
  const [localData, setLocalData] =
    useState<FabricCategorySketchRow>(initialData);
  const [errors, setErrors] = useState<FabricCategorySketchRowErrors>({});
  const [touched, setTouched] = useState<FabricCategorySketchRowTouched>({});

  const handleFieldChange = useCallback(
    (field: keyof FabricCategorySketchRow, value: string) => {
      setLocalData((prev) => {
        const next = { ...prev, [field]: value };
        setErrors((prevErrors) => {
          if (!touched[field as keyof FabricCategorySketchRowTouched])
            return prevErrors;
          const nextErrors = { ...prevErrors };
          const updated = validateFabricSketchRow(next);
          if (updated[field as keyof FabricCategorySketchRowErrors]) {
            nextErrors[field as keyof FabricCategorySketchRowErrors] =
              updated[field as keyof FabricCategorySketchRowErrors];
          } else {
            delete nextErrors[field as keyof FabricCategorySketchRowErrors];
          }
          return nextErrors;
        });
        return next;
      });
    },
    [touched],
  );

  const handleBlur = useCallback(
    (field: keyof FabricCategorySketchRowTouched) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const nextErrors = { ...prev };
        const updated = validateFabricSketchRow(localData);
        if (updated[field]) {
          nextErrors[field] = updated[field];
        } else {
          delete nextErrors[field];
        }
        return nextErrors;
      });
    },
    [localData],
  );

  const handleSave = () => {
    const allErrors = validateFabricSketchRow(localData);
    setTouched({
      fabricCategoryId: true,
      quantity: true,
      unit: true,
      qualify: true,
    });
    setErrors(allErrors);

    if (Object.keys(allErrors).length === 0) {
      onSave(rowIndex, localData);
      onClose();
    }
  };

  return {
    localData,
    errors,
    touched,
    handleFieldChange,
    handleBlur,
    handleSave,
  };
}
