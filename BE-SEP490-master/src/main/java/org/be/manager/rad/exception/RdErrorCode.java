package org.be.manager.rad.exception;

import org.be.manager.exception.ErrorCode;
import org.springframework.http.HttpStatus;

/**
 * Error codes for the R&D (RAD) feature.
 *
 * <p>These constants are returned in the {@code code} field of {@code BaseResponse} so the
 * frontend can map each error to the correct localized message, independent of HTTP status.
 *
 * <p>Naming convention: {@code RD_{SUBFEATURE}_{ERROR}}
 */
public enum RdErrorCode implements ErrorCode {

    // -------------------------------------------------------------------------
    // Sketch (bản vẽ kỹ thuật)
    // -------------------------------------------------------------------------

    /** The requested technical sketch does not exist. */
    SKETCH_NOT_FOUND("RD_SKETCH_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** The draft referenced when creating a sketch does not exist. */
    SKETCH_DRAFT_NOT_FOUND("RD_SKETCH_DRAFT_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** The draft must be in APPROVED status before a sketch can be created from it. */
    SKETCH_DRAFT_NOT_APPROVED("RD_SKETCH_DRAFT_NOT_APPROVED", HttpStatus.BAD_REQUEST.value()),

    /** At least one material (fabric) is required to create/update a sketch. */
    SKETCH_NO_MATERIALS("RD_SKETCH_NO_MATERIALS", HttpStatus.BAD_REQUEST.value()),

    /** The material list contains a duplicate fabric entry. */
    SKETCH_DUPLICATE_MATERIAL("RD_SKETCH_DUPLICATE_MATERIAL", HttpStatus.CONFLICT.value()),

    /** A fabric's quantity must be greater than zero. */
    SKETCH_MATERIAL_INVALID_QUANTITY("RD_SKETCH_MATERIAL_INVALID_QUANTITY", HttpStatus.BAD_REQUEST.value()),

    /** The current user is not allowed to edit this sketch (wrong status or ownership). */
    SKETCH_EDIT_NOT_ALLOWED("RD_SKETCH_EDIT_NOT_ALLOWED", HttpStatus.FORBIDDEN.value()),

    // -------------------------------------------------------------------------
    // Draft (bản thô)
    // -------------------------------------------------------------------------

    /** The requested draft does not exist. */
    DRAFT_NOT_FOUND("RD_DRAFT_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** The collection (drawing) referenced when creating a draft does not exist. */
    DRAFT_COLLECTION_NOT_FOUND("RD_DRAFT_COLLECTION_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** The current user is not allowed to edit this draft (wrong status or ownership). */
    DRAFT_EDIT_NOT_ALLOWED("RD_DRAFT_EDIT_NOT_ALLOWED", HttpStatus.FORBIDDEN.value()),

    // -------------------------------------------------------------------------
    // Fabric (nguyên liệu / vải)
    // -------------------------------------------------------------------------

    /** The requested fabric category does not exist. */
    FABRIC_NOT_FOUND("RD_FABRIC_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** A fabric category with the same identifier already exists. */
    FABRIC_ALREADY_EXISTS("RD_FABRIC_ALREADY_EXISTS", HttpStatus.CONFLICT.value()),

    /** Resolving a fabric requires selecting an existing category or creating a new one. */
    FABRIC_RESOLVE_NO_SELECTION("RD_FABRIC_RESOLVE_NO_SELECTION", HttpStatus.BAD_REQUEST.value()),

    // -------------------------------------------------------------------------
    // Drawing / Collection (bộ sưu tập)
    // -------------------------------------------------------------------------

    /** The requested drawing/collection does not exist. */
    DRAWING_NOT_FOUND("RD_DRAWING_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** The plan referenced when creating a drawing/collection does not exist. */
    DRAWING_PLAN_NOT_FOUND("RD_DRAWING_PLAN_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** A drawing/collection with the same name or code already exists. */
    DRAWING_ALREADY_EXISTS("RD_DRAWING_ALREADY_EXISTS", HttpStatus.CONFLICT.value());

    // -------------------------------------------------------------------------

    private final String code;
    private final int httpStatus;

    RdErrorCode(String code, int httpStatus) {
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
