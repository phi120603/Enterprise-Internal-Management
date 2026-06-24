import {
  type ProductivityDto,
  type ProductivityUpdateDto,
} from "./productivity.dto";
import { type ProductivityFormData } from "./productivity.form";

export function mapProductivityFormToUpdateDto(
  data: ProductivityFormData,
): ProductivityUpdateDto {
  return {
    productivity: Number(data.productivity),
    unit: data.unit.trim(),
    workingHoursPerDay: Number(data.workingHoursPerDay),
  };
}

export function mapProductivityDtoToForm(
  dto: ProductivityDto,
): ProductivityFormData {
  return {
    productivity: String(dto.productivity),
    unit: dto.unit,
    workingHoursPerDay: String(dto.workingHoursPerDay),
  };
}
