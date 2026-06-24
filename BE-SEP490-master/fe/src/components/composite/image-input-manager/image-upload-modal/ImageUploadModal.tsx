import { useRef, useState } from "react";
import styles from "./ImageUploadModal.module.css";
import { Modal, MODAL_WIDTH } from "../../feedback/modal/Modal";
import { Alert, ALERT_VARIANTS } from "../../feedback/alert/Alert";
import { Button, BUTTON_VARIANTS } from "../../button/Button";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { translateKey, translateKeyWithParams } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Toast } from "@/lib/toast";
import { APP_CONFIG } from "@/data/config/app.config";

const CK = LOCALE_KEYS.common.camera;

type UploadError = "invalidImageType" | "fileTooLarge" | "fileReadFailed";

type ImageUploadModalProps = {
  open: boolean;
  onClose: () => void;
  onUpload: (file: Blob, previewUrl: string) => void;
  /** Called when the user chooses to switch to the camera instead. */
  onSwitchToCamera?: () => void;
};

export function ImageUploadModal({
  open,
  onClose,
  onUpload,
  onSwitchToCamera,
}: ImageUploadModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<UploadError | null>(null);

  const { acceptedMimeTypes, maxFileSizeBytes } = APP_CONFIG.imageUpload;
  const maxSizeMb = Math.round(maxFileSizeBytes / (1024 * 1024));

  function handleClose() {
    setError(null);
    onClose();
  }

  function triggerFileInput() {
    setError(null);
    inputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    // Reset value so the same file can be re-selected after an error.
    e.target.value = "";

    if (!file) return;

    if (!(acceptedMimeTypes as readonly string[]).includes(file.type)) {
      setError("invalidImageType");
      return;
    }

    if (file.size > maxFileSizeBytes) {
      setError("fileTooLarge");
      return;
    }

    const url = URL.createObjectURL(file);
    onUpload(file, url);
    Toast.success(translateKey(CK.uploadSuccess));
    setError(null);
    onClose();
  }

  function handleSwitchToCamera() {
    handleClose();
    onSwitchToCamera?.();
  }

  function getErrorMessage(err: UploadError): string {
    if (err === "fileTooLarge") {
      return translateKeyWithParams(CK.errors.fileTooLarge, { maxSizeMb });
    }
    return translateKey(
      err === "invalidImageType"
        ? CK.errors.invalidImageType
        : CK.errors.fileReadFailed,
    );
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={translateKey(CK.uploadImage)}
      width={MODAL_WIDTH.sm}
    >
      <div className={styles.body}>
        {error && (
          <Alert variant={ALERT_VARIANTS.error}>{getErrorMessage(error)}</Alert>
        )}

        <p className={styles.hint}>
          {translateKey(CK.chooseSourceDescription)}
        </p>

        <div className={styles.actions}>
          <Button variant={BUTTON_VARIANTS.primary} onClick={triggerFileInput}>
            <Icon name={ICON_KEYS.uploadImage} className={styles.buttonIcon} />
            {translateKey(CK.chooseFile)}
          </Button>

          {onSwitchToCamera && (
            <Button
              variant={BUTTON_VARIANTS.ghost}
              className={styles.switchButton}
              onClick={handleSwitchToCamera}
            >
              <Icon
                name={ICON_KEYS.camera}
                className={`${styles.buttonIcon} ${styles.switchButtonIcon}`}
              />
              {translateKey(CK.switchToCamera)}
            </Button>
          )}
        </div>

        {error && (
          <div className={styles.retryRow}>
            <Button variant={BUTTON_VARIANTS.ghost} onClick={triggerFileInput}>
              {translateKey(CK.retry)}
            </Button>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={acceptedMimeTypes.join(",")}
          className={styles.hiddenInput}
          onChange={handleFileChange}
        />
      </div>
    </Modal>
  );
}
