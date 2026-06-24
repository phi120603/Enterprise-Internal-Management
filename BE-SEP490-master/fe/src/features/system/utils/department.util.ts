import { type SelectOption } from "@/components/composite/select-field";
import {
  DEPARTMENT_UI_STATUS,
  type DepartmentUiStatus,
  type DepartmentTableDomain,
} from "@/entities/department";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";

export type DepartmentSelectOption = SelectOption<string>;

export function mapDepartmentsToOptions(
  departments: DepartmentTableDomain[],
): DepartmentSelectOption[] {
  return departments.map((d) => ({ value: d.id, label: d.name }));
}

export function getDepartmentStatusTone(
  status: DepartmentUiStatus,
): TextTone | undefined {
  switch (status) {
    case DEPARTMENT_UI_STATUS.active:
      return TEXT_TONES.success;
    case DEPARTMENT_UI_STATUS.closed:
      return TEXT_TONES.danger;
    default:
      return undefined;
  }
}
