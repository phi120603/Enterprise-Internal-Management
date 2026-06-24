import { useState, useCallback } from "react";
import { flushSync } from "react-dom";
import {
  EMPTY_COLLECTION_ROW,
  COLLECTION_ROW_FIELDS,
  mapCollectionRowToBulkCreateDto,
  type CollectionRow,
} from "@/entities/collection";
import { type FieldErrors, type FieldTouched } from "@/types";
import { collectionValidators } from "../../utils";
import { useBulkCreateCollectionMutation } from "../mutation/collection";

export type CollectionBulkCreateRow = {
  data: CollectionRow;
  errors: FieldErrors<CollectionRow>;
  touched: FieldTouched<CollectionRow>;
  rowError?: string;
};

export type CollectionBulkCreateSubmitError = {
  row: number;
  message: string;
};

function validateRow(data: CollectionRow): FieldErrors<CollectionRow> {
  const errors: FieldErrors<CollectionRow> = {};

  for (const field of COLLECTION_ROW_FIELDS) {
    const validator = collectionValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) {
        errors[field] = error;
      }
    }
  }

  return errors;
}

export function useCollectionBulkCreate(initialRows: CollectionRow[]) {
  const bulkCreateMutation = useBulkCreateCollectionMutation();

  const buildRow = useCallback(
    (data: CollectionRow): CollectionBulkCreateRow => {
      const errors = validateRow(data);
      return { data, errors, touched: {} };
    },
    [],
  );

  const [rows, setRows] = useState<CollectionBulkCreateRow[]>(() =>
    initialRows.map((data) => buildRow(data)),
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<
    CollectionBulkCreateSubmitError[]
  >([]);

  const updateCell = useCallback(
    (rowIndex: number, field: keyof CollectionRow, value: string) => {
      setRows((prev) => {
        const next = [...prev];
        const row = next[rowIndex];
        const updatedData = { ...row.data, [field]: value };

        const validator = collectionValidators[field];
        const shouldValidateField =
          COLLECTION_ROW_FIELDS.includes(field) && !!row.touched[field];
        const fieldError = shouldValidateField ? validator?.(value) : undefined;

        const updatedErrors = { ...row.errors };
        if (shouldValidateField && fieldError) {
          updatedErrors[field] = fieldError;
        } else {
          delete updatedErrors[field];
        }

        next[rowIndex] = {
          ...row,
          data: updatedData,
          errors: updatedErrors,
          rowError: undefined,
        };
        return next;
      });

      setSubmitErrors([]);
    },
    [],
  );

  const handleBlur = useCallback(
    (rowIndex: number, field: keyof CollectionRow) => {
      setRows((prev) => {
        const next = [...prev];
        const row = next[rowIndex];
        const updatedTouched = { ...row.touched, [field]: true };
        const updatedErrors = { ...row.errors };

        if (COLLECTION_ROW_FIELDS.includes(field)) {
          const validator = collectionValidators[field];
          const error = validator
            ? validator(String(row.data[field] ?? ""))
            : undefined;

          if (error) {
            updatedErrors[field] = error;
          } else {
            delete updatedErrors[field];
          }
        }

        next[rowIndex] = {
          ...row,
          touched: updatedTouched,
          errors: updatedErrors,
        };

        return next;
      });
    },
    [],
  );

  const removeRow = useCallback((rowIndex: number) => {
    setSubmitErrors([]);
    setRows((prev) => prev.filter((_, i) => i !== rowIndex));
  }, []);

  const replaceRow = useCallback((rowIndex: number, data: CollectionRow) => {
    setRows((prev) => {
      const next = [...prev];
      const errors = validateRow(data);
      next[rowIndex] = {
        ...next[rowIndex],
        data,
        errors,
        touched: {
          name: true,
          code: true,
        },
        rowError: undefined,
      };
      return next;
    });
    setSubmitErrors([]);
  }, []);

  const addEmptyRow = useCallback(() => {
    setSubmitErrors([]);
    setRows((prev) => [...prev, buildRow(EMPTY_COLLECTION_ROW)]);
  }, [buildRow]);

  const appendRows = useCallback(
    (nextRows: CollectionRow[]) => {
      setSubmitErrors([]);
      setRows((prev) => [...prev, ...nextRows.map((row) => buildRow(row))]);
    },
    [buildRow],
  );

  function validateAll(): boolean {
    setSubmitErrors([]);
    const nextRows = rows.map((row) => {
      const errors = validateRow(row.data);
      return {
        ...row,
        errors,
        rowError: undefined,
        touched: {
          ...row.touched,
          name: true,
          code: true,
        },
      };
    });

    setRows(nextRows);

    return !nextRows.some((row) => Object.keys(row.errors).length > 0);
  }

  async function handleSubmit(onAllSuccess: () => void): Promise<number> {
    if (rows.length === 0) return 0;

    if (!validateAll()) return 0;

    setSubmitting(true);

    const results = await Promise.allSettled(
      rows.map((row) =>
        bulkCreateMutation.mutateAsync(
          mapCollectionRowToBulkCreateDto(row.data),
        ),
      ),
    );

    const nextSubmitErrors: CollectionBulkCreateSubmitError[] = [];
    let failedRowIndex = 0;
    const failedRows = rows.flatMap((row, i) => {
      const result = results[i];
      if (result?.status === "rejected") {
        const err = result.reason;
        const message =
          err instanceof Error ? err.message : "Failed to create collection.";
        failedRowIndex += 1;
        nextSubmitErrors.push({ row: failedRowIndex, message });
        return [{ ...row, rowError: message }];
      }

      return [];
    });

    const successCount = rows.length - failedRows.length;

    flushSync(() => {
      setRows(failedRows);
      setSubmitting(false);
    });

    if (failedRows.length === 0) {
      onAllSuccess();
      return successCount;
    }

    setSubmitErrors(nextSubmitErrors);
    return successCount;
  }

  return {
    rows,
    updateCell,
    handleBlur,
    addEmptyRow,
    appendRows,
    removeRow,
    replaceRow,
    handleSubmit,
    submitting,
    submitErrors,
  };
}
