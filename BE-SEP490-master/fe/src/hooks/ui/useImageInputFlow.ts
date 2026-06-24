import { useState, useCallback, useEffect, useRef } from "react";

export type ImageInputFlowState =
  | "idle"
  | "choosingSource"
  | "takingPhoto"
  | "uploadingImage";

export type UseImageInputFlowOptions = {
  /** Pre-fill the preview URL (e.g. from a server image) without marking hasNewImage. */
  initialImageUrl?: string;
};

export type UseImageInputFlowReturn = {
  /** The new image blob, or null if no new image has been selected. */
  imageFile: Blob | null;
  /** The URL to display in the preview — either a new blob URL or the initialImageUrl. */
  imagePreviewUrl: string | undefined;
  /** True when the user has picked a new image (blob URL is active). */
  hasNewImage: boolean;
  /** Current step in the image-input flow. */
  flowState: ImageInputFlowState;
  /** Open the source-chooser modal to begin the flow. */
  openImageInput: () => void;
  /** Reset image state back to the initial URL and close the flow. */
  resetImageInput: () => void;
  /** Called by the camera modal on successful capture. Closes the flow. */
  handleCapture: (blob: Blob, url: string) => void;
  /** Called by the upload modal on successful file selection. Closes the flow. */
  handleUpload: (blob: Blob, url: string) => void;
  /** Transition from choosingSource → takingPhoto. */
  chooseCamera: () => void;
  /** Transition from choosingSource → uploadingImage. */
  chooseUpload: () => void;
  /** Switch from the upload modal to the camera modal (cross-fallback). */
  switchToCamera: () => void;
  /** Switch from the camera modal to the upload modal (cross-fallback). */
  switchToUpload: () => void;
  /** Close the active modal and return to idle. */
  close: () => void;
};

export function useImageInputFlow(
  options?: UseImageInputFlowOptions,
): UseImageInputFlowReturn {
  const [imageFile, setImageFile] = useState<Blob | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | undefined>(
    options?.initialImageUrl,
  );
  const [flowState, setFlowState] = useState<ImageInputFlowState>("idle");

  // Track the active blob URL we created so we can revoke it.
  const blobUrlRef = useRef<string | null>(null);

  // Revoke the blob URL when the component using this hook unmounts.
  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, []);

  function setNewImage(blob: Blob, url: string) {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    blobUrlRef.current = url;
    setImageFile(blob);
    setImagePreviewUrl(url);
  }

  const openImageInput = useCallback(() => {
    setFlowState("choosingSource");
  }, []);

  const resetImageInput = useCallback(() => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    setImageFile(null);
    setImagePreviewUrl(options?.initialImageUrl);
    setFlowState("idle");
  }, [options?.initialImageUrl]);

  const handleCapture = useCallback((blob: Blob, url: string) => {
    setNewImage(blob, url);
    setFlowState("idle");
  }, []);

  const handleUpload = useCallback((blob: Blob, url: string) => {
    setNewImage(blob, url);
    setFlowState("idle");
  }, []);

  const chooseCamera = useCallback(() => {
    setFlowState("takingPhoto");
  }, []);

  const chooseUpload = useCallback(() => {
    setFlowState("uploadingImage");
  }, []);

  const switchToCamera = useCallback(() => {
    setFlowState("takingPhoto");
  }, []);

  const switchToUpload = useCallback(() => {
    setFlowState("uploadingImage");
  }, []);

  const close = useCallback(() => {
    setFlowState("idle");
  }, []);

  return {
    imageFile,
    imagePreviewUrl,
    hasNewImage: imageFile !== null,
    flowState,
    openImageInput,
    resetImageInput,
    handleCapture,
    handleUpload,
    chooseCamera,
    chooseUpload,
    switchToCamera,
    switchToUpload,
    close,
  };
}
