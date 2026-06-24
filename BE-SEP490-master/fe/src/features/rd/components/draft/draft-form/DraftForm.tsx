import styles from "./DraftForm.module.css";
import { useDraftForm } from "../../../hooks/draft";
import { type DraftFormData, DRAFT_MAX_LENGTH } from "@/entities/draft";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { ImageCaptureCard } from "@/components/composite/image-capture-card";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { type SelectOption } from "@/components/composite/select-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import { type ChangeEvent, useState, useEffect } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";

type CollectionOption = SelectOption<string>;

type DraftFormProps = DataFormProps<DraftFormData> & {
  collectionOptions?: CollectionOption[];
  loadingCollections?: boolean;
  imageUrl?: string;
  onTakePhoto?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function DraftForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  collectionOptions = [],
  loadingCollections = false,
  imageUrl,
  onTakePhoto,
  onDirtyChange,
}: DraftFormProps) {
  const persist = mode === DATA_FORM_MODES.create; // Only persist form data in create mode

  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit: baseHandleSubmit,
  } = useDraftForm({
    initialValues,
    onSubmit,
    persist,
  });
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  const displayError = apiError ?? formError;
  const NAME_FIELD = "name";
  const COLLECTION_ID_FIELD = "collectionId";
  const DESCRIPTION_FIELD = "description";

  const selectedCollection =
    collectionOptions.find((opt) => opt.value === form.collectionId) ?? null;

  const handleFieldChange =
    (field: keyof DraftFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  function handleCollectionChange(option: CollectionOption | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(COLLECTION_ID_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  function handleDescriptionChange(value: string) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(DESCRIPTION_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}
      <form onSubmit={baseHandleSubmit} className={styles.form} noValidate>
        <SplitRow>
          <SplitLeft>
            <Card height={CARD_HEIGHT.full}>
              <DetailGrid>
                <FormField
                  id={NAME_FIELD}
                  label={translateKey(RD.draft.labels.name)}
                  value={form.name}
                  onChange={handleFieldChange(NAME_FIELD)}
                  onBlur={handleBlur(NAME_FIELD)}
                  error={touched.name ? errors.name : undefined}
                  maxLength={DRAFT_MAX_LENGTH.name}
                  span={2}
                  fullWidth
                  required
                />

                <SelectFormField<string>
                  id={COLLECTION_ID_FIELD}
                  label={translateKey(RD.draft.labels.collection)}
                  options={collectionOptions}
                  value={selectedCollection}
                  onChange={handleCollectionChange}
                  error={touched.collectionId ? errors.collectionId : undefined}
                  selectProps={{
                    onBlur: handleBlur(COLLECTION_ID_FIELD),
                    isLoading: loadingCollections,
                    isDisabled:
                      loadingCollections || mode === DATA_FORM_MODES.update,
                    noOptionsMessage: () =>
                      translateKey(RD.draft.labels.noCollectionOptions),
                  }}
                  fullWidth
                  required
                />

                <RichTextareaFormField
                  id={DESCRIPTION_FIELD}
                  label={translateKey(RD.draft.labels.description)}
                  value={form.description}
                  onChange={handleDescriptionChange}
                  onBlur={() => handleBlur(DESCRIPTION_FIELD)()}
                  error={touched.description ? errors.description : undefined}
                  toolbarWrap={true}
                  maxLength={DRAFT_MAX_LENGTH.description}
                  span={2}
                  fullWidth
                />
              </DetailGrid>
            </Card>

            <SplitRight>
              <ImageCaptureCard src={imageUrl} onTakePhoto={onTakePhoto} />
            </SplitRight>
          </SplitLeft>
        </SplitRow>

        <SplitRow>
          <SplitLeft>
            <div className={styles.submitSection}>
              <SubmitActionButton loading={pending}>
                {mode === DATA_FORM_MODES.create
                  ? translateKey(RD.draft.pages.create)
                  : translateKey(CK.saveChanges)}
              </SubmitActionButton>
            </div>
          </SplitLeft>
        </SplitRow>
      </form>
    </>
  );
}
