export const MAX_RECEIPT_BYTES = 8 * 1024 * 1024;

export const RECEIPT_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

export type ReceiptMimeType = (typeof RECEIPT_MIME_TYPES)[number];

export function isReceiptMimeType(value: string): value is ReceiptMimeType {
  return RECEIPT_MIME_TYPES.some((mimeType) => mimeType === value);
}

export function isReceiptSizeValid(size: number) {
  return Number.isFinite(size) && size > 0 && size <= MAX_RECEIPT_BYTES;
}

export function hasReceiptSignature(bytes: Uint8Array, mimeType: string) {
  if (mimeType === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mimeType === "image/png") {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mimeType === "image/webp") {
    return String.fromCharCode(...bytes.subarray(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.subarray(8, 12)) === "WEBP";
  }
  if (mimeType === "application/pdf") return String.fromCharCode(...bytes.subarray(0, 4)) === "%PDF";
  return false;
}