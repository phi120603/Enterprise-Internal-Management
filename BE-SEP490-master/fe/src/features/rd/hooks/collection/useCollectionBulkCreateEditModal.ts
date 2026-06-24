import { useState, useCallback } from "react";
import { type CollectionRow } from "@/entities/collection";
import { type FieldErrors, type FieldTouched } from "@/types";
import { collectionValidators } from "@/features/rd/utils";

function validateAll(data: CollectionRow): FieldErrors<CollectionRow> {
  const errors: FieldErrors<CollectionRow> = {};
  const fields = ["name", "code"] as const;
  for (const field of fields) {
    const validator = collectionValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) errors[field] = error;
    }
  }
  return errors;
}

type UseCollectionBulkCreateEditModalParams = {
  initialData: CollectionRow;
  rowIndex: number;
  onSave: (rowIndex: number, data: CollectionRow) => void;
  onClose: () => void;
};

export function useCollectionBulkCreateEditModal({
  initialData,
  rowIndex,
  onSave,
  onClose,
}: UseCollectionBulkCreateEditModalParams) {
  const [localData, setLocalData] = useState<CollectionRow>(initialData);
  const [errors, setErrors] = useState<FieldErrors<CollectionRow>>({});
  const [touched, setTouched] = useState<FieldTouched<CollectionRow>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  const handleChange = useCallback(
    (field: keyof CollectionRow, value: string) => {
      setLocalData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!touched[field]) return prev;
        const validator = collectionValidators[field];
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
    (field: keyof CollectionRow) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const validator = collectionValidators[field];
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
    setTouched({ name: true, code: true });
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
