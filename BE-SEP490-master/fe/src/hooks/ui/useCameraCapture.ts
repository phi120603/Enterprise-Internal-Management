import { useRef, useState, useCallback, useEffect } from "react";

export type CameraErrorType =
  | "not-supported"
  | "permission-denied"
  | "no-device"
  | "camera-in-use"
  | "unknown";

export type CameraError = {
  type: CameraErrorType;
};

function mapDomException(err: unknown): CameraError {
  if (!(err instanceof DOMException)) {
    return { type: "unknown" };
  }

  let type: CameraErrorType;

  switch (err.name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      type = "permission-denied";
      break;
    case "NotFoundError":
    case "DevicesNotFoundError":
      type = "no-device";
      break;
    case "NotReadableError":
    case "TrackStartError":
      type = "camera-in-use";
      break;
    default:
      type = "unknown";
  }

  return { type };
}

export type UseCameraCaptureReturn = {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isLoading: boolean;
  isStreaming: boolean;
  error: CameraError | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  capturePhoto: () => Promise<Blob | null>;
};

export function useCameraCapture(): UseCameraCaptureReturn {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<CameraError | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
  }, []);

  const startCamera = useCallback(async () => {
    setError(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setError({ type: "not-supported" });
      return;
    }

    setIsLoading(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setIsStreaming(true);
    } catch (err) {
      setError(mapDomException(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const capturePhoto = useCallback((): Promise<Blob | null> => {
    return new Promise((resolve) => {
      const video = videoRef.current;

      if (!video || !isStreaming) {
        resolve(null);
        return;
      }

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.9);
    });
  }, [isStreaming]);

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return {
    videoRef,
    isLoading,
    isStreaming,
    error,
    startCamera,
    stopCamera,
    capturePhoto,
  };
}
