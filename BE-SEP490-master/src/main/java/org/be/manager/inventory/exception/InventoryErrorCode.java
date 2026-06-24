package org.be.manager.inventory.exception;

import org.be.manager.exception.ErrorCode;
import org.springframework.http.HttpStatus;

/**
 * Error codes for the Inventory feature.
 *
 * <p>These constants are returned in the {@code code} field of {@code BaseResponse} so the
 * frontend can map each error to the correct localized message, independent of HTTP status.
 *
 * <p>Naming convention: {@code INV_{SUBFEATURE}_{ERROR}}
 */
public enum InventoryErrorCode implements ErrorCode {

    // -------------------------------------------------------------------------
    // Item (hàng kho)
    // -------------------------------------------------------------------------

    /** The requested inventory item does not exist. */
    ITEM_NOT_FOUND("INV_ITEM_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** An item with the same item code already exists. */
    ITEM_CODE_DUPLICATE("INV_ITEM_CODE_DUPLICATE", HttpStatus.BAD_REQUEST.value()),

    /** An item with the same SKU code already exists. */
    ITEM_SKU_DUPLICATE("INV_ITEM_SKU_DUPLICATE", HttpStatus.BAD_REQUEST.value()),

    /** The item does not belong to the specified warehouse. */
    ITEM_WRONG_WAREHOUSE("INV_ITEM_WRONG_WAREHOUSE", HttpStatus.BAD_REQUEST.value()),

    // -------------------------------------------------------------------------
    // Warehouse (kho)
    // -------------------------------------------------------------------------

    /** The requested warehouse does not exist. */
    WAREHOUSE_NOT_FOUND("INV_WAREHOUSE_NOT_FOUND", HttpStatus.NOT_FOUND.value()),

    /** A unique warehouse code could not be generated (internal conflict). */
    WAREHOUSE_CODE_GENERATE_FAILED("INV_WAREHOUSE_CODE_GENERATE_FAILED", HttpStatus.CONFLICT.value());

    private final String code;
    private final int httpStatus;

    InventoryErrorCode(String code, int httpStatus) {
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
