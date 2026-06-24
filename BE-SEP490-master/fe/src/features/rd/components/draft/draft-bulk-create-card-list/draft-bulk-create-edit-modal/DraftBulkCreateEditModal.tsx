import { type DraftRow } from "@/entities/draft";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { type SelectOption } from "@/components/composite/select-field";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useDraftBulkCreateEditModal } from "@/features/rd/hooks/draft/useDraftBulkCreateEditModal";
import styles from "./DraftBulkCreateEditModal.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type DraftBulkCreateEditModalProps = {
  open: boolean;
  rowIndex: number;
  initialData: DraftRow;
  collectionOptions: SelectOption<string>[];
  loadingCollections?: boolean;
  onSave: (rowIndex: number, data: DraftRow) => void;
  onClose: () => void;
};

export function DraftBulkCreateEditModal({
  open,
  rowIndex,
  initialData,
  collectionOptions,
  loadingCollections = false,
  onSave,
  onClose,
}: DraftBulkCreateEditModalProps) {
  const {
    localData,
    errors,
    touched,
    showConfirm,
    setShowConfirm,
    handleChange,
    handleBlur,
    handleSave,
    handleRequestClose,
  } = useDraftBulkCreateEditModal({ initialData, rowIndex, onSave, onClose });

  const isFullScreen = useModalFullScreen();

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`#${rowIndex + 1}`}
        fullScreen={isFullScreen}
        closeOnEscape={false}
        closeOnOverlayClick={false}
        width={MODAL_WIDTH.lg}
      >
        <div className={styles.form}>
          <FormField
            id={`draft-edit-${rowIndex}-name`}
            label={translateKey(RD.draft.labels.name)}
            value={localData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            error={touched.name ? errors.name : undefined}
            required
          />
          <SelectFormField<string>
            id={`draft-edit-${rowIndex}-collectionId`}
            label={translateKey(RD.draft.labels.collection)}
            options={collectionOptions}
            value={
              collectionOptions.find(
                (o) => o.value === localData.collectionId,
              ) ?? null
            }
            onChange={(option) =>
              handleChange("collectionId", option?.value ?? "")
            }
            error={touched.collectionId ? errors.collectionId : undefined}
            message={translateKey(RD.draft.labels.collectionFilterHint)}
            fullWidth
            selectProps={{
              onBlur: () => handleBlur("collectionId"),
              isLoading: loadingCollections,
              isDisabled: loadingCollections,
              noOptionsMessage: () =>
                translateKey(RD.draft.labels.noCollectionOptions),
            }}
            required
          />
          <RichTextareaFormField
            id={`draft-edit-${rowIndex}-description`}
            label={translateKey(RD.draft.labels.description)}
            value={localData.description}
            onChange={(value) => handleChange("description", value)}
            onBlur={() => handleBlur("description")}
            error={touched.description ? errors.description : undefined}
            toolbarWrap={true}
            maxLength={1000}
            fullWidth
          />

          <div className={styles.footer}>
            <Button onClick={handleSave}>{translateKey(CK.saveChanges)}</Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        title={translateKey(MSG.navigation.leaveWarningTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(MSG.navigation.leaveWarningMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={() => setShowConfirm(false)}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              variant={BUTTON_VARIANTS.danger}
              onClick={() => {
                setShowConfirm(false);
                onClose();
              }}
            >
              {translateKey(MSG.navigation.leaveAction)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
