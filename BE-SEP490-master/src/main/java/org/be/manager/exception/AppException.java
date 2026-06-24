package org.be.manager.exception;

/**
 * General-purpose application exception that carries a structured error code
 * alongside the human-readable message.
 *
 * <p>Usage:
 * <pre>{@code
 * throw new AppException(RdErrorCode.SKETCH_NOT_FOUND, "Bản vẽ kỹ thuật không tồn tại");
 * }</pre>
 *
 * The global exception handler will pick this up and populate the {@code code} field
 * on {@link org.be.manager.constant.BaseResponse} so the frontend can map it to
 * the correct localized message.
 */
public class AppException extends RuntimeException {

    private final String code;
    private final int httpStatus;

    public AppException(ErrorCode errorCode, String message) {
        super(message);
        this.code = errorCode.getCode();
        this.httpStatus = errorCode.getHttpStatus();
    }

    public String getCode() {
        return code;
    }

    public int getHttpStatus() {
        return httpStatus;
    }
}
