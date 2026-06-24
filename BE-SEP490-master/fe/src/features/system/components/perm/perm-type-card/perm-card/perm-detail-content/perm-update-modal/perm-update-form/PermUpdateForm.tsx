import { useState, useEffect, useMemo } from "react";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid } from "@/components/composite/detail";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  PERM_MAX_LENGTH,
  type PermFormData,
} from "@/features/system/entities/perm";
import { type PermItemUi } from "@/features/system/entities/perm-item";
import { PermMatrix } from "../../perm-matrix";
import styles from "./PermUpdateForm.module.css";

type Props = {
  initialValues: PermFormData;
  permItems: PermItemUi[];
  onSubmit: (data: PermFormData) => Promise<void>;
  pending?: boolean;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const PERM = LOCALE_KEYS.system.perm;

export function PermUpdateForm({
  initialValues,
  permItems,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: Props) {
  const [description, setDescription] = useState(initialValues.description);
  const [permItemsState, setPermItemsState] = useState(initialValues.permItems);
  const [descriptionTouched, setDescriptionTouched] = useState(false);

  const isDirty = useMemo(
    () =>
      description !== initialValues.description ||
      JSON.stringify(permItemsState) !==
        JSON.stringify(initialValues.permItems),
    [description, permItemsState, initialValues],
  );

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const descriptionError =
    descriptionTouched && !description.trim()
      ? translateKey(CK.validation.richTextRequired)
      : undefined;

  function handleDescriptionChange(value: string) {
    if (apiError) onClearApiError?.();
    setDescription(value);
  }

  function handleMatrixChange(id: string, permit: boolean) {
    if (apiError) onClearApiError?.();
    setPermItemsState((prev) =>
      prev.map((item) => (item.id === id ? { ...item, permit } : item)),
    );
  }

  const editablePermItems = useMemo(
    () =>
      permItems.map((item) => {
        const state = permItemsState.find((s) => s.id === item.id);
        return state ? { ...item, permit: state.permit } : item;
      }),
    [permItems, permItemsState],
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDescriptionTouched(true);
    if (!description.trim()) return;
    await onSubmit({ description, permItems: permItemsState });
  }

  return (
    <>
      {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <DetailGrid>
          <RichTextareaFormField
            id="perm-description"
            label={translateKey(PERM.labels.description)}
            value={description}
            onChange={handleDescriptionChange}
            onBlur={() => setDescriptionTouched(true)}
            error={descriptionError}
            maxLength={PERM_MAX_LENGTH.description}
            span={2}
            toolbarWrap
            required
          />
        </DetailGrid>

        <PermMatrix
          permItems={editablePermItems}
          onChange={handleMatrixChange}
        />

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending} disabled={pending}>
            {translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
