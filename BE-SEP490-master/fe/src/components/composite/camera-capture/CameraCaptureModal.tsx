import { useEffect } from "react";
import styles from "./CameraCaptureModal.module.css";
import { Modal, MODAL_WIDTH } from "../feedback/modal/Modal";
import { Alert, ALERT_VARIANTS } from "../feedback/alert/Alert";
import { Button, BUTTON_VARIANTS } from "../button/Button";
import { Spinner } from "../feedback/spinner/Spinner";
import { Icon, ICON_KEYS } from "../../ui/icon";
import { useCameraCapture, type CameraErrorType } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Toast } from "@/lib/toast";

const CK = LOCALE_KEYS.common.camera;

const ERROR_LOCALE_KEYS: Record<CameraErrorType, string> = {
  "not-supported": CK.errors.notSupported,
  "permission-denied": CK.errors.permissionDenied,
  "no-device": CK.errors.noDevice,
  "camera-in-use": CK.errors.cameraInUse,
  unknown: CK.errors.unknown,
};

type CameraCaptureModalProps = {
  open: boolean;
  onClose: () => void;
  onCapture: (photo: Blob, previewUrl: string) => void;
  /** Called when the user chooses to switch to file upload instead. */
  onSwitchToUpload?: () => void;
};

export function CameraCaptureModal({
  open,
  onClose,
  onCapture,
  onSwitchToUpload,
}: CameraCaptureModalProps) {
  const {
    videoRef,
    isLoading,
    isStreaming,
    error,
    startCamera,
    stopCamera,
    capturePhoto,
  } = useCameraCapture();

  useEffect(() => {
    if (open) {
      startCamera();
    } else {
      stopCamera();
    }
  }, [open, startCamera, stopCamera]);

  async function handleCapture() {
    const blob = await capturePhoto();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    onCapture(blob, url);
    Toast.success(translateKey(CK.captureSuccess));
    onClose();
  }

  function handleClose() {
    stopCamera();
    onClose();
  }

  function handleSwitchToUpload() {
    handleClose();
    onSwitchToUpload?.();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={translateKey(CK.takePhoto)}
      width={MODAL_WIDTH.md}
    >
      <div className={styles.body}>
        {isLoading && (
          <div className={styles.stateContainer}>
            <Spinner />
            <span className={styles.stateText}>
              {translateKey(CK.startingCamera)}
            </span>
          </div>
        )}

        {!isLoading && error && (
          <div className={styles.stateContainer}>
            <Alert variant={ALERT_VARIANTS.error}>
              {translateKey(ERROR_LOCALE_KEYS[error.type])}
            </Alert>
            <div className={styles.recoveryActions}>
              <Button
                variant={BUTTON_VARIANTS.ghost}
                className={styles.retryButton}
                onClick={startCamera}
              >
                {translateKey(CK.retry)}
              </Button>
              {onSwitchToUpload && (
                <Button
                  variant={BUTTON_VARIANTS.primary}
                  className={styles.switchToUploadButton}
                  onClick={handleSwitchToUpload}
                >
                  <Icon
                    name={ICON_KEYS.uploadImage}
                    className={styles.buttonIcon}
                  />
                  {translateKey(CK.switchToUpload)}
                </Button>
              )}
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={styles.video}
          style={{ display: isStreaming ? "block" : "none" }}
        />

        {isStreaming && (
          <div className={styles.actions}>
            <Button variant={BUTTON_VARIANTS.primary} onClick={handleCapture}>
              <Icon name={ICON_KEYS.camera} className={styles.buttonIcon} />
              {translateKey(CK.capture)}
            </Button>
            {onSwitchToUpload && (
              <Button
                variant={BUTTON_VARIANTS.ghost}
                className={styles.streamingSwitchButton}
                onClick={handleSwitchToUpload}
              >
                <Icon
                  name={ICON_KEYS.uploadImage}
                  className={`${styles.buttonIcon} ${styles.streamingSwitchIcon}`}
                />
                {translateKey(CK.switchToUpload)}
              </Button>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
