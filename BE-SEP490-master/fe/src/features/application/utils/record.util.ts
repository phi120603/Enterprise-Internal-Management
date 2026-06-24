import { type SelectOption } from "@/components/composite/select-field";
import { type RecordTableDomain } from "../entities/record";

export type RecordSelectOption = SelectOption<string>;

function mapRecordToOption(record: RecordTableDomain): RecordSelectOption {
  return {
    value: record.id,
    label: record.title,
  };
}

export function buildRecordSelectOptions(
  records: RecordTableDomain[],
): RecordSelectOption[] {
  return records.map(mapRecordToOption);
}
