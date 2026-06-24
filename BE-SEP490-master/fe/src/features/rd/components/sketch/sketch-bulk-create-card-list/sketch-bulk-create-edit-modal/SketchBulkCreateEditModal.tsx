import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { type SelectOption } from "@/components/composite/select-field";
import { type SketchRow } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useSketchBulkCreateEditModal } from "@/features/rd/hooks/sketch/useSketchBulkCreateEditModal";
import { FabricCategorySketchSubList } from "../../fabric-category-sketch-sub-list";
import styles from "./SketchBulkCreateEditModal.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type SketchBulkCreateEditModalProps = {
  open: boolean;
  rowIndex: number;
  initialData: SketchRow;
  draftOptions: SelectOption<string>[];
  loadingDraftOptions?: boolean;
  onSave: (rowIndex: number, data: SketchRow) => void;
  onClose: () => void;
};

export function SketchBulkCreateEditModal({
  open,
  rowIndex,
  initialData,
  draftOptions,
  loadingDraftOptions = false,
  onSave,
  onClose,
}: SketchBulkCreateEditModalProps) {
  const {
    localData,
    errors,
    touched,
    showConfirm,
    setShowConfirm,
    fabricsEmptyError,
    subListRef,
    fabricOptions,
    loadingFabrics,
    handleChange,
    handleBlur,
    handleFabricsChange,
    handleSave,
    handleRequestClose,
  } = useSketchBulkCreateEditModal({ initialData, rowIndex, onSave, onClose });

  const isFullScreen = useModalFullScreen();

  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`#${rowIndex + 1}`}
        fullScreen={isFullScreen}
        closeOnEscape={false}
        closeOnOverlayClick={false}
      >
        <div className={styles.form}>
          <FormField
            id={`sketch-edit-${rowIndex}-name`}
            label={translateKey(RD.sketch.labels.name)}
            value={localData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            error={touched.name ? errors.name : undefined}
            required
          />
          <FormField
            id={`sketch-edit-${rowIndex}-type`}
            label={translateKey(RD.sketch.labels.type)}
            value={localData.type}
            onChange={(e) => handleChange("type", e.target.value)}
            onBlur={() => handleBlur("type")}
            error={touched.type ? errors.type : undefined}
            required
          />
          <SelectFormField<string>
            id={`sketch-edit-${rowIndex}-draftId`}
            label={translateKey(RD.sketch.labels.draft)}
            options={draftOptions}
            value={
              draftOptions.find((o) => o.value === localData.draftId) ?? null
            }
            onChange={(option) => handleChange("draftId", option?.value ?? "")}
            error={touched.draftId ? errors.draftId : undefined}
            message={translateKey(RD.sketch.labels.draftFilterHint)}
            fullWidth
            selectProps={{
              placeholder: translateKey(
                RD.sketch.labels.selectDraftPlaceholder,
              ),
              onBlur: () => handleBlur("draftId"),
              noOptionsMessage: () =>
                translateKey(RD.sketch.labels.noDraftOptions),
              isLoading: loadingDraftOptions,
              isDisabled: loadingDraftOptions,
              menuPortalTarget,
              menuPosition: "fixed",
            }}
            required
          />
          <RichTextareaFormField
            id={`sketch-edit-${rowIndex}-qualify`}
            label={translateKey(RD.sketch.labels.qualify)}
            value={localData.qualify}
            onChange={(value) => handleChange("qualify", value)}
            onBlur={() => handleBlur("qualify")}
            error={touched.qualify ? errors.qualify : undefined}
            placeholder={translateKey(RD.sketch.labels.qualifyPlaceholder)}
            maxLength={1000}
            minHeight={100}
            maxHeight={250}
            toolbarWrap={true}
          />

          <RichTextareaFormField
            id={`sketch-edit-${rowIndex}-note`}
            label={translateKey(RD.sketch.labels.notes)}
            value={localData.note}
            onChange={(value) => handleChange("note", value)}
            onBlur={() => handleBlur("note")}
            error={touched.note ? errors.note : undefined}
            placeholder={translateKey(RD.sketch.labels.notesPlaceholder)}
            maxLength={1000}
            minHeight={100}
            maxHeight={250}
            toolbarWrap={true}
          />

          <FabricCategorySketchSubList
            ref={subListRef}
            rows={localData.fabrics}
            onChange={handleFabricsChange}
            fabricOptions={fabricOptions}
            loadingFabrics={loadingFabrics}
          />

          {fabricsEmptyError && (
            <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.danger}>
              {translateKey(RD.sketch.errors.fabricCategoriesRequired)}
            </Text>
          )}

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
