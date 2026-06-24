import { useState, useCallback } from "react";
import { type DraftRow } from "@/entities/draft";
import { type FieldErrors, type FieldTouched } from "@/types";
import { draftValidators } from "@/features/rd/utils";

function validateAll(data: DraftRow): FieldErrors<DraftRow> {
  const errors: FieldErrors<DraftRow> = {};
  const fields = ["collectionId", "name", "description"] as const;
  for (const field of fields) {
    const validator = draftValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) errors[field] = error;
    }
  }
  return errors;
}

type UseDraftBulkCreateEditModalParams = {
  initialData: DraftRow;
  rowIndex: number;
  onSave: (rowIndex: number, data: DraftRow) => void;
  onClose: () => void;
};

export function useDraftBulkCreateEditModal({
  initialData,
  rowIndex,
  onSave,
  onClose,
}: UseDraftBulkCreateEditModalParams) {
  const [localData, setLocalData] = useState<DraftRow>(initialData);
  const [errors, setErrors] = useState<FieldErrors<DraftRow>>({});
  const [touched, setTouched] = useState<FieldTouched<DraftRow>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  const handleChange = useCallback(
    (field: keyof DraftRow, value: string) => {
      setLocalData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!touched[field as keyof FieldTouched<DraftRow>]) return prev;
        const validator = draftValidators[field];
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
    (field: keyof DraftRow) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const validator = draftValidators[field];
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
    setTouched({ name: true, collectionId: true, description: true });
    setErrors(allErrors);

    if (Object.keys(allErrors).length === 0) {
      onSave(rowIndex, localData);
      onClose();
    }
  };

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
    handleChange,
    handleBlur,
    handleSave,
    handleRequestClose,
  };
}
