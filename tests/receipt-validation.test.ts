import { describe, expect, it } from "bun:test";
import {
  hasReceiptSignature,
  isReceiptMimeType,
  isReceiptSizeValid,
  MAX_RECEIPT_BYTES,
} from "../src/lib/receipt-validation";

describe("receipt validation", () => {
  it("accepts JPEG, PNG, WebP, and PDF but rejects unsupported media", () => {
    expect(isReceiptMimeType("image/jpeg")).toBe(true);
    expect(isReceiptMimeType("image/png")).toBe(true);
    expect(isReceiptMimeType("image/webp")).toBe(true);
    expect(isReceiptMimeType("application/pdf")).toBe(true);
    expect(isReceiptMimeType("video/mp4")).toBe(false);
  });

  it("allows an 8 MB receipt and rejects files above the limit or empty files", () => {
    expect(MAX_RECEIPT_BYTES).toBe(8 * 1024 * 1024);
    expect(isReceiptSizeValid(MAX_RECEIPT_BYTES)).toBe(true);
    expect(isReceiptSizeValid(MAX_RECEIPT_BYTES + 1)).toBe(false);
    expect(isReceiptSizeValid(0)).toBe(false);
  });

  it("checks file signatures against the declared receipt type", () => {
    expect(hasReceiptSignature(new Uint8Array([0xff, 0xd8, 0xff, 0x00]), "image/jpeg")).toBe(true);
    expect(hasReceiptSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47]), "image/png")).toBe(true);
    expect(hasReceiptSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47]), "application/pdf")).toBe(false);
  });
});