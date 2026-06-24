import { useState, useCallback } from "react";
import { flushSync } from "react-dom";
import {
  EMPTY_DRAFT_ROW,
  DRAFT_ROW_FIELDS,
  mapDraftRowToBulkCreateDto,
  type DraftRow,
} from "@/entities/draft";
import { type FieldErrors, type FieldTouched } from "@/types";
import { draftValidators } from "../../utils";
import { useBulkCreateDraftMutation } from "../mutation/draft";

export type DraftBulkCreateRow = {
  data: DraftRow;
  errors: FieldErrors<DraftRow>;
  touched: FieldTouched<DraftRow>;
  rowError?: string;
};

export type DraftBulkCreateSubmitError = {
  row: number;
  message: string;
};

function validateRow(data: DraftRow): FieldErrors<DraftRow> {
  const errors: FieldErrors<DraftRow> = {};

  for (const field of DRAFT_ROW_FIELDS) {
    const validator = draftValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) {
        errors[field] = error;
      }
    }
  }

  return errors;
}

export function useDraftBulkCreate(initialRows: DraftRow[]) {
  const bulkCreateMutation = useBulkCreateDraftMutation();

  const buildRow = useCallback((data: DraftRow): DraftBulkCreateRow => {
    const errors = validateRow(data);
    return { data, errors, touched: {} };
  }, []);

  const [rows, setRows] = useState<DraftBulkCreateRow[]>(() =>
    initialRows.map((data) => buildRow(data)),
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<
    DraftBulkCreateSubmitError[]
  >([]);

  const updateCell = useCallback(
    (rowIndex: number, field: keyof DraftRow, value: string) => {
      setRows((prev) => {
        const next = [...prev];
        const row = next[rowIndex];
        const updatedData = { ...row.data, [field]: value };

        const validator = draftValidators[field];
        const shouldValidateField =
          DRAFT_ROW_FIELDS.includes(field as never) && !!row.touched[field];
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

  const handleBlur = useCallback((rowIndex: number, field: keyof DraftRow) => {
    setRows((prev) => {
      const next = [...prev];
      const row = next[rowIndex];
      const updatedTouched = { ...row.touched, [field]: true };
      const updatedErrors = { ...row.errors };

      if (DRAFT_ROW_FIELDS.includes(field as never)) {
        const validator = draftValidators[field];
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
  }, []);

  const removeRow = useCallback((rowIndex: number) => {
    setSubmitErrors([]);
    setRows((prev) => prev.filter((_, i) => i !== rowIndex));
  }, []);

  const replaceRow = useCallback((rowIndex: number, data: DraftRow) => {
    setRows((prev) => {
      const next = [...prev];
      const errors = validateRow(data);
      next[rowIndex] = {
        ...next[rowIndex],
        data,
        errors,
        touched: {
          name: true,
          collectionId: true,
          description: true,
        },
        rowError: undefined,
      };
      return next;
    });
    setSubmitErrors([]);
  }, []);

  const addEmptyRow = useCallback(() => {
    setSubmitErrors([]);
    setRows((prev) => [...prev, buildRow(EMPTY_DRAFT_ROW)]);
  }, [buildRow]);

  const appendRows = useCallback(
    (nextRows: DraftRow[]) => {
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
          collectionId: true,
          description: true,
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
        bulkCreateMutation.mutateAsync(mapDraftRowToBulkCreateDto(row.data)),
      ),
    );

    const nextSubmitErrors: DraftBulkCreateSubmitError[] = [];
    let failedRowIndex = 0;
    const failedRows = rows.flatMap((row, i) => {
      const result = results[i];
      if (result?.status === "rejected") {
        const err = result.reason;
        const message =
          err instanceof Error ? err.message : "Failed to create draft.";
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
