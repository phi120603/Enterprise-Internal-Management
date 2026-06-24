package org.be.manager.plan.exception;

import org.be.manager.exception.ErrorCode;

/**
 * Error codes for the Planning feature.
 * Format: PLAN_{SUBFEATURE}_{ERROR}
 */
public enum PlanErrorCode implements ErrorCode {

    // ── Project ───────────────────────────────────────────────────────────────
    /** The referenced project does not exist. */
    PROJECT_NOT_FOUND("PLAN_PROJECT_NOT_FOUND", 404),

    // ── Plan ──────────────────────────────────────────────────────────────────
    /** The requested plan does not exist. */
    PLAN_NOT_FOUND("PLAN_NOT_FOUND", 404),
    /** Plan due date must be after start date. */
    PLAN_INVALID_DATE_RANGE("PLAN_INVALID_DATE_RANGE", 400),
    /** Production plan start date must be after the design plan due date. */
    PLAN_PRODUCTION_START_BEFORE_DESIGN_END("PLAN_PRODUCTION_START_BEFORE_DESIGN_END", 400),
    /** Plan has no production quantity (budget) set. */
    PLAN_NO_BUDGET("PLAN_NO_BUDGET", 400),
    /** No materials found for this plan. */
    PLAN_NO_MATERIALS("PLAN_NO_MATERIALS", 400),
    /** Plan type supplied in the request is not recognised. */
    PLAN_INVALID_TYPE("PLAN_INVALID_TYPE", 400),
    /** A design plan already exists for this project. */
    DESIGN_PLAN_ALREADY_EXISTS("PLAN_DESIGN_PLAN_ALREADY_EXISTS", 409),
    /** Design plan ID is required when creating a production plan. */
    DESIGN_PLAN_ID_MISSING("PLAN_DESIGN_PLAN_ID_MISSING", 400),
    /** A production plan already exists for this project. */
    PRODUCTION_PLAN_ALREADY_EXISTS("PLAN_PRODUCTION_PLAN_ALREADY_EXISTS", 409),
    /** The design plan does not belong to the requested project. */
    DESIGN_PLAN_NOT_BELONG_TO_PROJECT("PLAN_DESIGN_PLAN_NOT_BELONG_TO_PROJECT", 400),
    /** The design plan is in an invalid state. */
    DESIGN_PLAN_INVALID("PLAN_DESIGN_PLAN_INVALID", 400),
    /** The design plan must be completed before creating a production plan. */
    DESIGN_PLAN_NOT_DONE("PLAN_DESIGN_PLAN_NOT_DONE", 400),

    // ── Phase ─────────────────────────────────────────────────────────────────
    /** The requested phase does not exist. */
    PHASE_NOT_FOUND("PLAN_PHASE_NOT_FOUND", 404),
    /** Phase start date must be before or equal to end date. */
    PHASE_INVALID_DATE_RANGE("PLAN_PHASE_INVALID_DATE_RANGE", 400),
    /** Phase dates must fall within the parent plan's date range. */
    PHASE_OUT_OF_PLAN_RANGE("PLAN_PHASE_OUT_OF_PLAN_RANGE", 400),

    // ── Task ──────────────────────────────────────────────────────────────────
    /** The requested task does not exist. */
    TASK_NOT_FOUND("PLAN_TASK_NOT_FOUND", 404),
    /** Task start date must be before or equal to due date. */
    TASK_INVALID_DATE_RANGE("PLAN_TASK_INVALID_DATE_RANGE", 400),
    /** Task dates must fall within the parent phase's date range. */
    TASK_OUT_OF_PHASE_RANGE("PLAN_TASK_OUT_OF_PHASE_RANGE", 400),
    /** Effort-type task is missing planned value. */
    TASK_EFFORT_MISSING_PLANNED_VALUE("PLAN_TASK_EFFORT_MISSING_PLANNED_VALUE", 400),
    /** Task planned value must be greater than 0. */
    TASK_PLANNED_VALUE_MUST_BE_POSITIVE("PLAN_TASK_PLANNED_VALUE_MUST_BE_POSITIVE", 400),
    /** Quantity-type task is missing planned quantity. */
    TASK_QUANTITY_MISSING_PLANNED_QUANTITY("PLAN_TASK_QUANTITY_MISSING_PLANNED_QUANTITY", 400),
    /** Task planned quantity must be greater than 0. */
    TASK_PLANNED_QUANTITY_MUST_BE_POSITIVE("PLAN_TASK_PLANNED_QUANTITY_MUST_BE_POSITIVE", 400),
    /** Task type is invalid or unrecognized. */
    TASK_INVALID_TYPE("PLAN_TASK_INVALID_TYPE", 400),
    /** The referenced user was not found. */
    TASK_USER_NOT_FOUND("PLAN_TASK_USER_NOT_FOUND", 404),
    /** The referenced user is inactive/disabled. */
    TASK_USER_INACTIVE("PLAN_TASK_USER_INACTIVE", 400),

    // ── Execution ─────────────────────────────────────────────────────────────
    /** Execution progress cannot be lower than the current progress. */
    EXECUTION_PROGRESS_CANNOT_DECREASE("PLAN_EXECUTION_PROGRESS_CANNOT_DECREASE", 400),
    /** Execution progress must be between 0 and 1. */
    EXECUTION_INVALID_PROGRESS_RANGE("PLAN_EXECUTION_INVALID_PROGRESS_RANGE", 400),
    /** Task is already completed; execution cannot be updated. */
    EXECUTION_TASK_COMPLETED("PLAN_EXECUTION_TASK_COMPLETED", 400),
    /** Execution start date must be before or equal to due date. */
    EXECUTION_INVALID_DATE_RANGE("PLAN_EXECUTION_INVALID_DATE_RANGE", 400),
    /** Execution start date cannot be before the task start date. */
    EXECUTION_CANNOT_START_BEFORE_TASK("PLAN_EXECUTION_CANNOT_START_BEFORE_TASK", 400),

    // ── Productivity ──────────────────────────────────────────────────────────
    /** The requested productivity config does not exist. */
    PRODUCTIVITY_NOT_FOUND("PLAN_PRODUCTIVITY_NOT_FOUND", 404),
    /** Daily productivity must be greater than 0. */
    PRODUCTIVITY_MUST_BE_POSITIVE("PLAN_PRODUCTIVITY_MUST_BE_POSITIVE", 400),
    /** Working hours per day cannot be 0. */
    PRODUCTIVITY_WORKING_HOURS_ZERO("PLAN_PRODUCTIVITY_WORKING_HOURS_ZERO", 400),
    /** Working hours per day cannot exceed 24. */
    PRODUCTIVITY_WORKING_HOURS_EXCEEDS_24H("PLAN_PRODUCTIVITY_WORKING_HOURS_EXCEEDS_24H", 400);

    private final String code;
    private final int httpStatus;

    PlanErrorCode(String code, int httpStatus) {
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
