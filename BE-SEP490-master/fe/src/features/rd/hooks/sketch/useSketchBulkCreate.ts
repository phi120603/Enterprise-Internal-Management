import { useCallback, useState } from "react";
import { flushSync } from "react-dom";
import {
  EMPTY_SKETCH_ROW,
  SKETCH_ROW_FIELDS,
  mapSketchRowToBulkCreateDto,
  type SketchRow,
} from "@/entities/sketch";
import { type FieldErrors, type FieldTouched } from "@/types";
import { wrapPlainTextInParagraphHtml } from "@/lib";
import { sketchValidators } from "../../utils";
import { useBulkCreateSketchMutation } from "../mutation/sketch";

export type SketchBulkCreateRow = {
  data: SketchRow;
  errors: FieldErrors<SketchRow>;
  touched: FieldTouched<SketchRow>;
  rowError?: string;
};

export type SketchBulkCreateSubmitError = {
  row: number;
  message: string;
};

type SketchEditableField = Exclude<keyof SketchRow, "fabrics">;

function validateRow(data: SketchRow): FieldErrors<SketchRow> {
  const errors: FieldErrors<SketchRow> = {};

  for (const field of SKETCH_ROW_FIELDS) {
    const validator = sketchValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) {
        errors[field] = error;
      }
    }
  }

  return errors;
}

export function useSketchBulkCreate(initialRows: SketchRow[]) {
  const bulkCreateMutation = useBulkCreateSketchMutation();

  const buildRow = useCallback((data: SketchRow): SketchBulkCreateRow => {
    const normalizedData: SketchRow = {
      ...data,
      draftId: data.draftId ?? "",
      // Keep qualify in HTML format for rich textarea consistency.
      qualify: wrapPlainTextInParagraphHtml(data.qualify),
      // Keep note in HTML format for rich textarea consistency.
      note: wrapPlainTextInParagraphHtml(data.note),
    };

    const errors = validateRow(normalizedData);
    return { data: normalizedData, errors, touched: {} };
  }, []);

  const [rows, setRows] = useState<SketchBulkCreateRow[]>(() =>
    initialRows.map((data) => buildRow(data)),
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<
    SketchBulkCreateSubmitError[]
  >([]);

  const handleChange = useCallback(
    (rowIndex: number, field: SketchEditableField, value: string) => {
      setRows((prev) => {
        const next = [...prev];
        const row = next[rowIndex];
        const updatedData = { ...row.data, [field]: value };

        const validator = sketchValidators[field];
        const shouldValidateField =
          SKETCH_ROW_FIELDS.includes(field) && !!row.touched[field];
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
    (rowIndex: number, field: SketchEditableField) => {
      setRows((prev) => {
        const next = [...prev];
        const row = next[rowIndex];
        const updatedTouched = { ...row.touched, [field]: true };
        const updatedErrors = { ...row.errors };

        if (SKETCH_ROW_FIELDS.includes(field)) {
          const validator = sketchValidators[field];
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
    setRows((prev) => prev.filter((_, index) => index !== rowIndex));
  }, []);

  const replaceRow = useCallback((rowIndex: number, data: SketchRow) => {
    setRows((prev) => {
      const next = [...prev];
      const errors = validateRow(data);
      next[rowIndex] = {
        ...next[rowIndex],
        data,
        errors,
        touched: {
          name: true,
          type: true,
          qualify: true,
          draftId: true,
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
    setRows((prev) => [...prev, buildRow(EMPTY_SKETCH_ROW)]);
  }, [buildRow]);

  const appendRows = useCallback(
    (nextRows: SketchRow[]) => {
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
          type: true,
          qualify: true,
          draftId: true,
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
        bulkCreateMutation.mutateAsync(mapSketchRowToBulkCreateDto(row.data)),
      ),
    );

    const nextSubmitErrors: SketchBulkCreateSubmitError[] = [];
    let failedRowIndex = 0;
    const failedRows = rows.flatMap((row, i) => {
      const result = results[i];
      if (result?.status === "rejected") {
        const err = result.reason;
        const message =
          err instanceof Error ? err.message : "Failed to create sketch.";
        failedRowIndex += 1;
        nextSubmitErrors.push({ row: failedRowIndex, message });
        return [{ ...row, rowError: message }];
      }

      return [];
    });

    const successCount = rows.length - failedRows.length;

    // flushSync forces React to commit the row removal synchronously so that
    // TipTap's onChange (fired on editor destroy) runs NOW, before we set
    // submitErrors — preventing that onChange from clearing the errors below.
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
    handleChange,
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
