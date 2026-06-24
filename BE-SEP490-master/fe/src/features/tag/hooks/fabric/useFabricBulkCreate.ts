import { useState, useCallback } from "react";
import { flushSync } from "react-dom";
import {
  EMPTY_FABRIC_ROW,
  FABRIC_ROW_FIELDS,
  mapFabricRowToBulkCreateDto,
  type FabricRow,
} from "@/features/tag/entities/fabric";
import { type FieldErrors, type FieldTouched } from "@/types";
import { fabricValidators } from "../../utils";
import { useBulkCreateFabricMutation } from "../mutation/fabric";

export type FabricBulkCreateRow = {
  data: FabricRow;
  errors: FieldErrors<FabricRow>;
  touched: FieldTouched<FabricRow>;
  rowError?: string;
};

export type FabricBulkCreateSubmitError = {
  row: number;
  message: string;
};

function validateRow(data: FabricRow): FieldErrors<FabricRow> {
  const errors: FieldErrors<FabricRow> = {};

  for (const field of FABRIC_ROW_FIELDS) {
    const validator = fabricValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) {
        errors[field] = error;
      }
    }
  }

  return errors;
}

export function useFabricBulkCreate(initialRows: FabricRow[]) {
  const bulkCreateMutation = useBulkCreateFabricMutation();

  const buildRow = useCallback((data: FabricRow): FabricBulkCreateRow => {
    const errors = validateRow(data);
    return { data, errors, touched: {} };
  }, []);

  const [rows, setRows] = useState<FabricBulkCreateRow[]>(() =>
    initialRows.map((data) => buildRow(data)),
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<
    FabricBulkCreateSubmitError[]
  >([]);

  const updateCell = useCallback(
    (rowIndex: number, field: keyof FabricRow, value: string) => {
      setRows((prev) => {
        const next = [...prev];
        const row = next[rowIndex];
        const updatedData = { ...row.data, [field]: value };

        const validator = fabricValidators[field];
        const shouldValidateField =
          FABRIC_ROW_FIELDS.includes(field) && !!row.touched[field];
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

  const handleBlur = useCallback((rowIndex: number, field: keyof FabricRow) => {
    setRows((prev) => {
      const next = [...prev];
      const row = next[rowIndex];
      const updatedTouched = { ...row.touched, [field]: true };
      const updatedErrors = { ...row.errors };

      if (FABRIC_ROW_FIELDS.includes(field)) {
        const validator = fabricValidators[field];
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

  const replaceRow = useCallback((rowIndex: number, data: FabricRow) => {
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
          material: true,
          note: true,
        },
        rowError: undefined,
      };
      return next;
    });
    setSubmitErrors([]);
  }, []);

  const addEmptyRow = useCallback(() => {
    setSubmitErrors([]);
    setRows((prev) => [...prev, buildRow(EMPTY_FABRIC_ROW)]);
  }, [buildRow]);

  const appendRows = useCallback(
    (nextRows: FabricRow[]) => {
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
          material: true,
          note: true,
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
        bulkCreateMutation.mutateAsync(mapFabricRowToBulkCreateDto(row.data)),
      ),
    );

    const nextSubmitErrors: FabricBulkCreateSubmitError[] = [];
    let failedRowIndex = 0;
    const failedRows = rows.flatMap((row, i) => {
      const result = results[i];
      if (result?.status === "rejected") {
        const err = result.reason;
        const message =
          err instanceof Error ? err.message : "Failed to create fabric.";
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
