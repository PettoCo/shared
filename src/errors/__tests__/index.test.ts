import { describe, it, expect } from "vitest";
import { ERROR_CODES, type ApiErrorResponse, type ErrorCode } from "../index";

describe("Error Codes", () => {
  it("should have all expected error code categories", () => {
    expect(ERROR_CODES.VALIDATION_ERROR).toBeDefined();
    expect(ERROR_CODES.UNAUTHORIZED).toBeDefined();
    expect(ERROR_CODES.FORBIDDEN).toBeDefined();
    expect(ERROR_CODES.NOT_FOUND).toBeDefined();
    expect(ERROR_CODES.CONFLICT).toBeDefined();
    expect(ERROR_CODES.INTERNAL_ERROR).toBeDefined();
  });

  it("should have auth-specific error codes", () => {
    expect(ERROR_CODES.AUTH_INVALID_CREDENTIALS).toBeDefined();
    expect(ERROR_CODES.AUTH_EMAIL_EXISTS).toBeDefined();
    expect(ERROR_CODES.AUTH_PHONE_EXISTS).toBeDefined();
    expect(ERROR_CODES.AUTH_INVALID_OTP).toBeDefined();
    expect(ERROR_CODES.AUTH_OTP_EXPIRED).toBeDefined();
    expect(ERROR_CODES.AUTH_SESSION_EXPIRED).toBeDefined();
  });

  it("should have age restriction error code", () => {
    expect(ERROR_CODES.AGE_RESTRICTION_FAILED).toBeDefined();
  });

  it("should have pet-specific error codes", () => {
    expect(ERROR_CODES.PET_NOT_FOUND).toBeDefined();
    expect(ERROR_CODES.PET_NOT_ELIGIBLE).toBeDefined();
    expect(ERROR_CODES.PET_PHOTO_LIMIT_EXCEEDED).toBeDefined();
    expect(ERROR_CODES.PET_PHOTO_MIN_REQUIRED).toBeDefined();
  });

  it("should have premium error codes", () => {
    expect(ERROR_CODES.PREMIUM_REQUIRED).toBeDefined();
    expect(ERROR_CODES.PREMIUM_EXPIRED).toBeDefined();
  });

  it("should have match-specific error codes", () => {
    expect(ERROR_CODES.MATCH_NOT_FOUND).toBeDefined();
    expect(ERROR_CODES.MATCH_BLOCKED).toBeDefined();
    expect(ERROR_CODES.MATCH_SAME_SPECIES_REQUIRED).toBeDefined();
  });

  it("should have conversation error codes", () => {
    expect(ERROR_CODES.CONVERSATION_ARCHIVED).toBeDefined();
    expect(ERROR_CODES.CONVERSATION_NOT_PARTICIPANT).toBeDefined();
    expect(ERROR_CODES.CONVERSATION_BLOCKED).toBeDefined();
  });

  it("should have event error codes", () => {
    expect(ERROR_CODES.EVENT_NOT_FOUND).toBeDefined();
    expect(ERROR_CODES.EVENT_FULL).toBeDefined();
    expect(ERROR_CODES.EVENT_NOT_ELIGIBLE_SPECIES).toBeDefined();
    expect(ERROR_CODES.EVENT_NOT_ELIGIBLE_GENDER).toBeDefined();
    expect(ERROR_CODES.EVENT_ALREADY_ENDED).toBeDefined();
  });

  it("should have media error codes", () => {
    expect(ERROR_CODES.MEDIA_NOT_FOUND).toBeDefined();
    expect(ERROR_CODES.MEDIA_UPLOAD_FAILED).toBeDefined();
    expect(ERROR_CODES.MEDIA_INVALID_TYPE).toBeDefined();
  });

  it("should have admin error codes", () => {
    expect(ERROR_CODES.ADMIN_ROLE_EXISTS).toBeDefined();
    expect(ERROR_CODES.ADMIN_INSUFFICIENT_PERMISSIONS).toBeDefined();
  });

  it("should have unique error codes", () => {
    const values = Object.values(ERROR_CODES);
    const unique = [...new Set(values)];
    expect(unique).toHaveLength(values.length);
  });

  describe("ApiErrorResponse type", () => {
    it("should match expected structure", () => {
      const response: ApiErrorResponse = {
        error: {
          code: "PREMIUM_REQUIRED" as ErrorCode,
          message: "This filter requires an active premium subscription.",
        },
      };

      expect(response.error.code).toBe("PREMIUM_REQUIRED");
      expect(response.error.message).toBeTypeOf("string");
    });
  });
});
