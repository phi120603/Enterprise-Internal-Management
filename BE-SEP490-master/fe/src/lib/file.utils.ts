function triggerBlobDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadBlob(blob: Blob, fileName: string) {
  triggerBlobDownload(blob, fileName);
}

export function downloadArrayBuffer(
  buffer: ArrayBuffer,
  fileName: string,
  mimeType: string,
) {
  const blob = new Blob([buffer], { type: mimeType });
  triggerBlobDownload(blob, fileName);
}

export async function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return file.arrayBuffer();
}

export async function readFileAsText(file: File): Promise<string> {
  return file.text();
}

export async function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}
