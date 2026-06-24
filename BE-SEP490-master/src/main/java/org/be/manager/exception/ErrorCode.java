package org.be.manager.exception;

/**
 * Contract for all feature-level error code enums.
 * Each enum constant represents a specific business error with a unique string code
 * and the HTTP status that should accompany it.
 */
public interface ErrorCode {

    /** The unique error code string returned to the frontend (e.g. "RD_SKETCH_NOT_FOUND"). */
    String getCode();

    /** The HTTP status code to use in the response (e.g. 404, 400, 409). */
    int getHttpStatus();
}
