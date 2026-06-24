import { SKETCH_STATUS, type SketchStatus } from "./sketch.model";
import { SKETCH_UI_STATUS, type SketchUiStatus } from "./sketch.ui";
import { type SketchDtoStatus } from "./sketch.dto";

export const SKETCH_STATUS_DTO_TO_DOMAIN: Record<
  SketchDtoStatus,
  SketchStatus
> = {
  SUBMITTED: SKETCH_STATUS.submitted,
  APPROVED: SKETCH_STATUS.approved,
  REJECTED_BY_HOD: SKETCH_STATUS.rejectedByHod,
  REJECTED: SKETCH_STATUS.rejected,
};

export const SKETCH_STATUS_DOMAIN_TO_DTO: Record<
  SketchStatus,
  SketchDtoStatus
> = {
  [SKETCH_STATUS.submitted]: "SUBMITTED",
  [SKETCH_STATUS.approved]: "APPROVED",
  [SKETCH_STATUS.rejectedByHod]: "REJECTED_BY_HOD",
  [SKETCH_STATUS.rejected]: "REJECTED",
};

export const SKETCH_STATUS_DOMAIN_TO_UI: Record<SketchStatus, SketchUiStatus> =
  {
    [SKETCH_STATUS.submitted]: SKETCH_UI_STATUS.submitted,
    [SKETCH_STATUS.approved]: SKETCH_UI_STATUS.approved,
    [SKETCH_STATUS.rejectedByHod]: SKETCH_UI_STATUS.rejectedByHod,
    [SKETCH_STATUS.rejected]: SKETCH_UI_STATUS.rejected,
  };

export const SKETCH_STATUS_UI_TO_DOMAIN: Record<SketchUiStatus, SketchStatus> =
  {
    [SKETCH_UI_STATUS.submitted]: SKETCH_STATUS.submitted,
    [SKETCH_UI_STATUS.approved]: SKETCH_STATUS.approved,
    [SKETCH_UI_STATUS.rejectedByHod]: SKETCH_STATUS.rejectedByHod,
    [SKETCH_UI_STATUS.rejected]: SKETCH_STATUS.rejected,
  };
