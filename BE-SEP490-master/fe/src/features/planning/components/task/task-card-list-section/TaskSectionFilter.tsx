import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
} from "@/components/domain/filter-items";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import {
  SelectField,
  type SelectOption,
} from "@/components/composite/select-field";
import { type TaskFilters } from "../../../entities/task";
import { TASK_UI_STATUS, TASK_UI_TYPE } from "../../../entities/task/task.ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const TASK = LOCALE_KEYS.planning.task;

const TASK_TYPE_OPTIONS = [
  { value: TASK_UI_TYPE.effort, label: TASK_UI_TYPE.effort },
  { value: TASK_UI_TYPE.quantity, label: TASK_UI_TYPE.quantity },
] as const;

const TASK_STATUS_OPTIONS = [
  { value: TASK_UI_STATUS.notStarted, label: TASK_UI_STATUS.notStarted },
  { value: TASK_UI_STATUS.inProgress, label: TASK_UI_STATUS.inProgress },
  { value: TASK_UI_STATUS.done, label: TASK_UI_STATUS.done },
  { value: TASK_UI_STATUS.doneLate, label: TASK_UI_STATUS.doneLate },
  { value: TASK_UI_STATUS.delayed, label: TASK_UI_STATUS.delayed },
] as const;

function AssigneesFilterItem({
  assigneeOptions,
}: {
  assigneeOptions: SelectOption<string>[];
}) {
  const { value, set } = useFilterField<TaskFilters, "assigneeIds">(
    "assigneeIds",
  );

  const selectedOptions = assigneeOptions.filter((option) =>
    (value ?? []).includes(option.value),
  );

  return (
    <SelectField<string, true>
      isMulti
      options={assigneeOptions}
      value={selectedOptions}
      onChange={(next) => {
        const ids = (next ?? []).map((option) => option.value);
        set((ids.length > 0 ? ids : undefined) as TaskFilters["assigneeIds"]);
      }}
      placeholder={translateKey(TASK.labels.assignees)}
    />
  );
}

type TaskSectionFilterProps = {
  filters: TaskFilters;
  onApply: (filters: TaskFilters) => void;
  assigneeOptions: SelectOption<string>[];
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function TaskSectionFilter({
  filters,
  onApply,
  assigneeOptions,
  autoApply = false,
  iconOnly = false,
}: TaskSectionFilterProps) {
  return (
    <FilterDropdown<TaskFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(TASK.labels.name)}>
          <StringFieldFilterItem<TaskFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(TASK.labels.type)}>
          <EnumFieldFilterItem<
            TaskFilters,
            "type",
            (typeof TASK_TYPE_OPTIONS)[number]["value"] | undefined
          >
            field="type"
            options={TASK_TYPE_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(TASK.labels.status)}>
          <EnumFieldFilterItem<
            TaskFilters,
            "status",
            (typeof TASK_STATUS_OPTIONS)[number]["value"] | undefined
          >
            field="status"
            options={TASK_STATUS_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(TASK.labels.createdTime)}
        >
          <DateFieldFilterItem<
            TaskFilters,
            "createdTime"
          > field="createdTime" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRowStacked
          label={translateKey(TASK.labels.startDate)}
        >
          <DateFieldFilterItem<TaskFilters, "startDate"> field="startDate" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRowStacked
          label={translateKey(TASK.labels.dueDate)}
        >
          <DateFieldFilterItem<TaskFilters, "dueDate"> field="dueDate" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(TASK.labels.executions)}>
          <NumberFieldFilterItem<
            TaskFilters,
            "executionCount"
          > field="executionCount" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(TASK.labels.assignees)}
        >
          <AssigneesFilterItem assigneeOptions={assigneeOptions} />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
