package org.be.manager.hod.exception;

import org.be.manager.exception.ErrorCode;
import org.springframework.http.HttpStatus;

/**
 * Error codes for the HOD (Head of Department) feature.
 *
 * <p>These constants are returned in the {@code code} field of {@code BaseResponse} so the
 * frontend can map each error to the correct localized message, independent of HTTP status.
 *
 * <p>Naming convention: {@code HOD_{SUBFEATURE}_{ERROR}}
 */
public enum HodErrorCode implements ErrorCode {

    // -------------------------------------------------------------------------
    // Notification
    // -------------------------------------------------------------------------

    /** The requested notification does not exist. */
    NOTIFICATION_NOT_FOUND("HOD_NOTIFICATION_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** Mass notification requires at least one recipient. */
    NOTIFICATION_RECIPIENT_REQUIRED("HOD_NOTIFICATION_RECIPIENT_REQUIRED", HttpStatus.BAD_REQUEST.value()),

    /** The target user for the notification does not exist. */
    USER_NOT_FOUND("HOD_USER_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** Cannot send a notification to an inactive user account. */
    USER_INACTIVE("HOD_USER_INACTIVE", HttpStatus.BAD_REQUEST.value()),

    /** The current session has no authenticated user. */
    USER_NOT_LOGGED_IN("HOD_USER_NOT_LOGGED_IN", HttpStatus.UNAUTHORIZED.value());

    private final String code;
    private final int httpStatus;

    HodErrorCode(String code, int httpStatus) {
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
