import { CameraCaptureModal } from "../camera-capture/CameraCaptureModal";
import { ImageSourceChooserModal } from "./image-source-chooser-modal";
import { ImageUploadModal } from "./image-upload-modal";
import { type ImageInputFlowState } from "@/hooks/ui/useImageInputFlow";

type ImageInputManagerProps = {
  /** Current step in the flow, driven by useImageInputFlow. */
  flowState: ImageInputFlowState;
  /** Close the active modal and return to idle. */
  onClose: () => void;
  /** Successful camera capture. */
  onCapture: (blob: Blob, url: string) => void;
  /** Successful file upload. */
  onUpload: (blob: Blob, url: string) => void;
  /** User chose Camera in the source chooser. */
  onChooseCamera: () => void;
  /** User chose Upload in the source chooser. */
  onChooseUpload: () => void;
  /** User switched from camera-fail recovery to upload. */
  onSwitchToUpload: () => void;
  /** User switched from upload to camera. */
  onSwitchToCamera: () => void;
};

/**
 * Master orchestrator that renders the correct image-input modal based on
 * `flowState` from `useImageInputFlow`. Compose this alongside the hook in any
 * page or component that needs image capture / upload.
 */
export function ImageInputManager({
  flowState,
  onClose,
  onCapture,
  onUpload,
  onChooseCamera,
  onChooseUpload,
  onSwitchToUpload,
  onSwitchToCamera,
}: ImageInputManagerProps) {
  return (
    <>
      <ImageSourceChooserModal
        open={flowState === "choosingSource"}
        onClose={onClose}
        onChooseCamera={onChooseCamera}
        onChooseUpload={onChooseUpload}
      />

      <CameraCaptureModal
        open={flowState === "takingPhoto"}
        onClose={onClose}
        onCapture={onCapture}
        onSwitchToUpload={onSwitchToUpload}
      />

      <ImageUploadModal
        open={flowState === "uploadingImage"}
        onClose={onClose}
        onUpload={onUpload}
        onSwitchToCamera={onSwitchToCamera}
      />
    </>
  );
}
