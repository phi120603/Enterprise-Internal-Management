package org.be.manager.exception;

import org.be.manager.constant.BaseResponse;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AppException.class)
    public ResponseEntity<BaseResponse<?>> handleAppException(AppException ex) {
        return new ResponseEntity<>(
                BaseResponse.error(ex.getMessage(), ex.getCode(), ex.getHttpStatus()),
                HttpStatus.valueOf(ex.getHttpStatus())
        );
    }

    @ExceptionHandler(ChangeSetPersister.NotFoundException.class)
    public ResponseEntity<BaseResponse<?>> handleException(ChangeSetPersister.NotFoundException exception) {
        return new ResponseEntity<>(
                BaseResponse.error(exception.getMessage(), HttpStatus.NOT_FOUND.value()),
                HttpStatus.NOT_FOUND
        );
    }

    @ExceptionHandler(BadHttpRequestException.class)
    public ResponseEntity<BaseResponse<?>> handleBadException(BadHttpRequestException exception) {
        return new ResponseEntity<>(
                BaseResponse.error(exception.getMessage(), HttpStatus.BAD_REQUEST.value()),
                HttpStatus.BAD_REQUEST
        );
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<BaseResponse<?>> handleAccessDenied(AccessDeniedException ex) {
        return new ResponseEntity<>(
                BaseResponse.error("Bạn không có quyền thực hiện hành động này", HttpStatus.FORBIDDEN.value()),
                HttpStatus.FORBIDDEN
        );
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<BaseResponse<?>> handleBadCredentials(BadCredentialsException ex) {
        return new ResponseEntity<>(
                BaseResponse.error("Tên đăng nhập/email hoặc mật khẩu không đúng", "INVALID_CREDENTIALS", HttpStatus.UNAUTHORIZED.value()),
                HttpStatus.UNAUTHORIZED
        );
    }

    @ExceptionHandler(org.springframework.security.authentication.DisabledException.class)
    public ResponseEntity<BaseResponse<?>> handleDisabled(org.springframework.security.authentication.DisabledException ex) {
        return new ResponseEntity<>(
                BaseResponse.error("Tài khoản đã bị vô hiệu hóa", "ACCOUNT_DISABLED", HttpStatus.UNAUTHORIZED.value()),
                HttpStatus.UNAUTHORIZED
        );
    }

    @ExceptionHandler(org.springframework.security.core.AuthenticationException.class)
    public ResponseEntity<BaseResponse<?>> handleAuthException(org.springframework.security.core.AuthenticationException ex) {
        return new ResponseEntity<>(
                BaseResponse.error("Lỗi xác thực: " + ex.getMessage(), HttpStatus.UNAUTHORIZED.value()),
                HttpStatus.UNAUTHORIZED
        );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<BaseResponse<?>> handleValidationException(MethodArgumentNotValidException ex) {
        String errorMessage = ex.getBindingResult().getFieldErrors()
                .stream()
                .map(err -> err.getDefaultMessage())
                .findFirst()
                .orElse("Dữ liệu không hợp lệ");
        return new ResponseEntity<>(
                BaseResponse.error(errorMessage, HttpStatus.BAD_REQUEST.value()),
                HttpStatus.BAD_REQUEST
        );
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<BaseResponse<?>> handleDataIntegrity(DataIntegrityViolationException ex) {
        Throwable root = ex.getMostSpecificCause();
        String detail = root != null ? root.getMessage() : ex.getMessage();
        String message = "Không thể lưu dữ liệu do vi phạm ràng buộc cơ sở dữ liệu.";
        if (detail != null) {
            if (detail.contains("application_type") || detail.contains("CK__applicati")) {
                message = "Giá trị application_type không được phép (thiếu RECORD trong CHECK trên SQL Server). "
                        + "Khởi động lại backend sau khi cập nhật code, hoặc chạy script db-script/fix-application-application-type-check.sql.";
            } else if (detail.length() < 400) {
                message = message + " Chi tiết: " + detail;
            }
        }
        return new ResponseEntity<>(
                BaseResponse.error(message, HttpStatus.INTERNAL_SERVER_ERROR.value()),
                HttpStatus.INTERNAL_SERVER_ERROR
        );
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<BaseResponse<?>> handleGeneralException(Exception ex) {
        return new ResponseEntity<>(
                BaseResponse.error("Đã có lỗi hệ thống xảy ra: " + ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR.value()),
                HttpStatus.INTERNAL_SERVER_ERROR
        );
    }
}
