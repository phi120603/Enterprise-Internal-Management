package org.be.manager.bod.exception;

import org.be.manager.exception.ErrorCode;
import org.springframework.http.HttpStatus;

/**
 * Error codes for the BOD (Board of Directors) feature.
 *
 * <p>These constants are returned in the {@code code} field of {@code BaseResponse} so the
 * frontend can map each error to the correct localized message, independent of HTTP status.
 *
 * <p>Naming convention: {@code BOD_{SUBFEATURE}_{ERROR}}
 */
public enum BodErrorCode implements ErrorCode {

    // -------------------------------------------------------------------------
    // Department
    // -------------------------------------------------------------------------

    /** The requested department does not exist. */
    DEPARTMENT_NOT_FOUND("BOD_DEPARTMENT_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** A department with the same code already exists. */
    DEPARTMENT_CODE_DUPLICATE("BOD_DEPARTMENT_CODE_DUPLICATE", HttpStatus.BAD_REQUEST.value()),

    /** The target department is not active. */
    DEPARTMENT_NOT_ACTIVE("BOD_DEPARTMENT_NOT_ACTIVE", HttpStatus.BAD_REQUEST.value()),

    // -------------------------------------------------------------------------
    // User / Staff management
    // -------------------------------------------------------------------------

    /** The requested user does not exist. */
    USER_NOT_FOUND("BOD_USER_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** A user with the same email address already exists. */
    USER_EMAIL_DUPLICATE("BOD_USER_EMAIL_DUPLICATE", HttpStatus.BAD_REQUEST.value()),

    /** The current session has no authenticated user. */
    USER_NOT_LOGGED_IN("BOD_USER_NOT_LOGGED_IN", HttpStatus.UNAUTHORIZED.value()),

    /** Only a manager is allowed to create staff accounts. */
    USER_NOT_MANAGER("BOD_USER_NOT_MANAGER", HttpStatus.FORBIDDEN.value()),

    /** A manager can only create staff in their own department. */
    USER_WRONG_DEPARTMENT("BOD_USER_WRONG_DEPARTMENT", HttpStatus.FORBIDDEN.value()),

    /** The user has no department-role mapping. */
    USER_NO_DEPARTMENT_MAPPING("BOD_USER_NO_DEPARTMENT_MAPPING", HttpStatus.BAD_REQUEST.value()),

    /** The provided role code is not valid (must be ROLE_MANAGER or ROLE_STAFF). */
    USER_INVALID_ROLE("BOD_USER_INVALID_ROLE", HttpStatus.BAD_REQUEST.value()),

    /** The requested role does not exist. */
    ROLE_NOT_FOUND("BOD_ROLE_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    // -------------------------------------------------------------------------
    // Vendor / Partner (Party)
    // -------------------------------------------------------------------------

    /** The requested vendor (party) does not exist. */
    VENDOR_NOT_FOUND("BOD_VENDOR_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** The requested partner (party) does not exist. */
    PARTNER_NOT_FOUND("BOD_PARTNER_NOT_FOUND", HttpStatus.NOT_FOUND.value());

    private final String code;
    private final int httpStatus;

    BodErrorCode(String code, int httpStatus) {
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
