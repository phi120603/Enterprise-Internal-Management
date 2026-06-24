package org.be.manager.security.exception;

import org.be.manager.exception.ErrorCode;

/**
 * Error codes for the Security / Auth feature.
 *
 * <p>These constants are returned in the {@code code} field of {@code BaseResponse} so the
 * frontend can map each error to the correct localized message.
 */
public enum SecurityErrorCode implements ErrorCode {

    // ── User ──────────────────────────────────────────────────────────────────
    /** The requested user does not exist. */
    USER_NOT_FOUND("AUTH_USER_NOT_FOUND", 404),
    /** The provided current password does not match the stored password. */
    USER_WRONG_PASSWORD("AUTH_USER_WRONG_PASSWORD", 400),
    /** A user with this email already exists. */
    USER_EMAIL_ALREADY_EXISTS("AUTH_USER_EMAIL_ALREADY_EXISTS", 409),

    // ── Department ────────────────────────────────────────────────────────────
    /** The target department is not in ACTIVE status. */
    DEPARTMENT_NOT_ACTIVE("AUTH_DEPARTMENT_NOT_ACTIVE", 400);

    private final String code;
    private final int httpStatus;

    SecurityErrorCode(String code, int httpStatus) {
        this.code = code;
        this.httpStatus = httpStatus;
    }

    @Override
    public String getCode() {
        return code;
    }

    @Override
    public int getHttpStatus() {
        return httpStatus;
    }
}
