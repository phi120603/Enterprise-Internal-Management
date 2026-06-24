import styles from "./ItemForm.module.css";
import { useItemForm } from "../../../hooks/item";
import { type ItemFormData, ITEM_MAX_LENGTH } from "@/entities/item";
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
import { FormField } from "@/components/composite/form/form-field/FormField";
import { ImageCard } from "@/components/composite/image-card/ImageCard";
import { TakePhotoButton } from "@/components/composite/buttons/take-photo-button";
import { type ChangeEvent } from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { useIconButton } from "@/hooks/ui";

type ItemFormProps = DataFormProps<ItemFormData> & {
  imageUrl?: string;
  onTakePhoto?: () => void;
};

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

export function ItemForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  imageUrl,
  onTakePhoto,
}: ItemFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const iconOnly = useIconButton();
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useItemForm({
    initialValues,
    onSubmit,
    persist,
  });

  const displayError = apiError ?? formError;

  const CODE_FIELD = "code" as const;
  const NAME_FIELD = "name" as const;
  const SKU_CODE_FIELD = "skuCode" as const;
  const DESCRIPTION_FIELD = "description" as const;

  const handleFieldChange =
    (field: keyof ItemFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      handleChange(field)(e);
    };

  const handleDescriptionChange = (value: string) => {
    if (apiError) onClearApiError?.();

    handleChange(DESCRIPTION_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLInputElement>);
  };

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <SplitRow>
          <SplitLeft>
            <Card height={CARD_HEIGHT.full}>
              <DetailGrid>
                <FormField
                  id={NAME_FIELD}
                  label={translateKey(INV.item.labels.name)}
                  value={form.name}
                  onChange={handleFieldChange(NAME_FIELD)}
                  onBlur={handleBlur(NAME_FIELD)}
                  error={touched.name ? errors.name : undefined}
                  maxLength={ITEM_MAX_LENGTH.name}
                  span={2}
                  fullWidth
                  required
                />

                <FormField
                  id={CODE_FIELD}
                  label={translateKey(INV.item.labels.code)}
                  value={form.code}
                  onChange={handleFieldChange(CODE_FIELD)}
                  onBlur={handleBlur(CODE_FIELD)}
                  error={touched.code ? errors.code : undefined}
                  maxLength={ITEM_MAX_LENGTH.code}
                  fullWidth
                  required
                />

                <FormField
                  id={SKU_CODE_FIELD}
                  label={translateKey(INV.item.labels.skuCode)}
                  value={form.skuCode}
                  onChange={handleFieldChange(SKU_CODE_FIELD)}
                  onBlur={handleBlur(SKU_CODE_FIELD)}
                  error={touched.skuCode ? errors.skuCode : undefined}
                  maxLength={ITEM_MAX_LENGTH.skuCode}
                  fullWidth
                  required
                />

                <RichTextareaFormField
                  id={DESCRIPTION_FIELD}
                  label={translateKey(INV.item.labels.description)}
                  value={form.description}
                  onChange={handleDescriptionChange}
                  onBlur={() => handleBlur(DESCRIPTION_FIELD)()}
                  error={touched.description ? errors.description : undefined}
                  maxLength={ITEM_MAX_LENGTH.description}
                  span={2}
                  fullWidth
                  toolbarWrap={true}
                />
              </DetailGrid>
            </Card>

            <SplitRight>
              <ImageCard
                title={translateKey(CK.image)}
                src={imageUrl}
                height={CARD_HEIGHT.full}
              >
                {onTakePhoto && (
                  <TakePhotoButton onClick={onTakePhoto} iconOnly={iconOnly} />
                )}
              </ImageCard>
            </SplitRight>
          </SplitLeft>
        </SplitRow>

        <SplitRow>
          <SplitLeft>
            <div className={styles.submitSection}>
              <SubmitActionButton loading={pending}>
                {mode === DATA_FORM_MODES.create
                  ? translateKey(INV.item.pages.create)
                  : translateKey(CK.saveChanges)}
              </SubmitActionButton>
            </div>
          </SplitLeft>
        </SplitRow>
      </form>
    </>
  );
}
