import styles from "./SketchForm.module.css";
import { useSketchForm } from "../../../hooks/sketch";
import {
  type SketchFormData,
  type FabricCategorySketchRow,
  SKETCH_MAX_LENGTH,
} from "@/entities/sketch";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { type SelectOption } from "@/components/composite/select-field";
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
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import {
  FabricCategorySketchSubList,
  type FabricCategorySketchSubListHandle,
} from "../fabric-category-sketch-sub-list";

type SketchFormProps = DataFormProps<SketchFormData> & {
  draftOptions: Option[];
  fabricOptions?: Option[];
  loadingFabrics?: boolean;
  loadingDrafts?: boolean;
  shouldValidateDraftValue?: boolean;
  imageUrl?: string;
  onTakePhoto?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
};

type Option = SelectOption<string>;

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function SketchForm(props: SketchFormProps) {
  const {
    mode,
    initialValues,
    onSubmit,
    pending = false,
    apiError,
    onClearApiError,
    draftOptions,
    fabricOptions = [],
    loadingFabrics = false,
    loadingDrafts = false,
    shouldValidateDraftValue = false,
    imageUrl,
    onTakePhoto,
    onDirtyChange,
  } = props;

  const persist = mode === DATA_FORM_MODES.create;
  const [isDirty, setIsDirty] = useState(false);
  const [fabrics, setFabrics] = useState<FabricCategorySketchRow[]>(
    () => initialValues?.fabrics ?? [],
  );
  const subListRef = useRef<FabricCategorySketchSubListHandle>(null);

  const NAME_FIELD = "name";
  const TYPE_FIELD = "type";
  const QUALIFY_FIELD = "qualify";
  const NOTE_FIELD = "note";
  const DRAFT_FIELD = "draftId";

  const {
    form,
    touched,
    errors,
    formError,
    submit,
    validate,
    handleChange,
    handleBlur,
  } = useSketchForm({
    initialValues,
    onSubmit: (data) => onSubmit({ ...data, fabrics }),
    persist,
  });

  const displayError = apiError ?? formError;
  const selectedDraft =
    draftOptions.find((option) => option.value === form.draftId) ?? null;

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    if (initialValues?.fabrics) {
      setFabrics(initialValues.fabrics);
    }
  }, [initialValues]);

  useEffect(() => {
    if (!shouldValidateDraftValue) return;
    if (!form.draftId) return;

    const hasValidDraft = draftOptions.some(
      (option) => option.value === form.draftId,
    );

    if (hasValidDraft) return;

    handleChange(DRAFT_FIELD)({
      target: { value: "" },
    } as ChangeEvent<HTMLInputElement>);
  }, [shouldValidateDraftValue, form.draftId, draftOptions, handleChange]);

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  const handleFieldChange =
    (field: keyof SketchFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  function handleDraftChange(option: Option | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(DRAFT_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  function handleNoteChange(value: string) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(NOTE_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLTextAreaElement>);
  }

  function handleQualifyChange(value: string) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(QUALIFY_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLTextAreaElement>);
  }

  function handleFabricsChange(nextRows: FabricCategorySketchRow[]) {
    markDirty();
    setFabrics(nextRows);
  }

  function onSubmitForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formValid = validate();
    const fabricsValid = subListRef.current?.validate() ?? true;
    if (!formValid || !fabricsValid) return;
    submit();
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={onSubmitForm} className={styles.form} noValidate>
        <SplitRow>
          <SplitLeft>
            <Card height={CARD_HEIGHT.full}>
              <DetailGrid>
                <FormField
                  id={NAME_FIELD}
                  label={translateKey(RD.sketch.labels.name)}
                  value={form.name}
                  onChange={handleFieldChange(NAME_FIELD)}
                  onBlur={handleBlur(NAME_FIELD)}
                  error={touched.name ? errors.name : undefined}
                  maxLength={SKETCH_MAX_LENGTH.name}
                  span={2}
                  fullWidth
                  required
                />

                <FormField
                  id={TYPE_FIELD}
                  label={translateKey(RD.sketch.labels.type)}
                  value={form.type}
                  onChange={handleFieldChange(TYPE_FIELD)}
                  onBlur={handleBlur(TYPE_FIELD)}
                  error={touched.type ? errors.type : undefined}
                  fullWidth
                  required
                />

                <SelectFormField<string>
                  id={DRAFT_FIELD}
                  label={translateKey(RD.sketch.labels.draft)}
                  options={draftOptions}
                  value={selectedDraft}
                  onChange={handleDraftChange}
                  error={touched.draftId ? errors.draftId : undefined}
                  message={translateKey(RD.sketch.labels.draftFilterHint)}
                  selectProps={{
                    onBlur: handleBlur(DRAFT_FIELD),
                    placeholder: translateKey(
                      RD.sketch.labels.selectDraftPlaceholder,
                    ),
                    noOptionsMessage: () =>
                      translateKey(RD.sketch.labels.noDraftOptions),
                    isLoading: loadingDrafts,
                    isDisabled:
                      loadingDrafts || mode === DATA_FORM_MODES.update,
                  }}
                  fullWidth
                  required
                />

                <RichTextareaFormField
                  id={QUALIFY_FIELD}
                  label={translateKey(RD.sketch.labels.qualify)}
                  value={form.qualify}
                  onChange={handleQualifyChange}
                  onBlur={handleBlur(QUALIFY_FIELD)}
                  error={touched.qualify ? errors.qualify : undefined}
                  placeholder={translateKey(
                    RD.sketch.labels.qualifyPlaceholder,
                  )}
                  maxLength={SKETCH_MAX_LENGTH.qualify}
                  span={2}
                  toolbarWrap={true}
                  fullWidth
                  required
                />

                <RichTextareaFormField
                  id={NOTE_FIELD}
                  label={translateKey(RD.sketch.labels.notes)}
                  value={form.note}
                  onChange={handleNoteChange}
                  onBlur={handleBlur(NOTE_FIELD)}
                  error={touched.note ? errors.note : undefined}
                  placeholder={translateKey(RD.sketch.labels.notesPlaceholder)}
                  maxLength={SKETCH_MAX_LENGTH.note}
                  span={2}
                  toolbarWrap={true}
                  fullWidth
                />
              </DetailGrid>
            </Card>

            <SplitRight>
              <ImageCaptureCard
                src={imageUrl}
                className={styles.imageCard}
                onTakePhoto={onTakePhoto}
              />
            </SplitRight>
          </SplitLeft>
        </SplitRow>

        <SplitRow>
          <SplitLeft>
            <FabricCategorySketchSubList
              ref={subListRef}
              rows={fabrics}
              onChange={handleFabricsChange}
              fabricOptions={fabricOptions}
              loadingFabrics={loadingFabrics}
              disabled={pending}
            />
          </SplitLeft>
        </SplitRow>

        <SplitRow>
          <SplitLeft>
            <div className={styles.submitSection}>
              <SubmitActionButton loading={pending}>
                {translateKey(CK.save)}
              </SubmitActionButton>
            </div>
          </SplitLeft>
        </SplitRow>
      </form>
    </>
  );
}
