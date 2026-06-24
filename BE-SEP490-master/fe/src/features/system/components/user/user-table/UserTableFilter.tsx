import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  type UserFilters,
  USER_STATUS,
  USER_STATUS_DOMAIN_TO_UI,
} from "@/entities/user";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const SYSTEM = LOCALE_KEYS.system;

type StringOption = { value: string; label: string };

const USER_STATUS_OPTIONS = [
  {
    value: USER_STATUS.active,
    label: USER_STATUS_DOMAIN_TO_UI[USER_STATUS.active],
  },
  {
    value: USER_STATUS.disabled,
    label: USER_STATUS_DOMAIN_TO_UI[USER_STATUS.disabled],
  },
] as const;

function DepartmentFilterItem({ options }: { options: StringOption[] }) {
  const { value, set } = useFilterField<UserFilters, "department">(
    "department",
  );
  return (
    <EnumSelectFilter
      options={options}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

function RoleFilterItem({ options }: { options: StringOption[] }) {
  const { value, set } = useFilterField<UserFilters, "role">("role");
  return (
    <EnumSelectFilter
      options={options}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

function StatusFilterItem() {
  const { value, set } = useFilterField<UserFilters, "status">("status");
  return (
    <EnumSelectFilter
      options={USER_STATUS_OPTIONS}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

type UserTableFiltersProps = {
  filters: UserFilters;
  onApply: (filters: UserFilters) => void;
  departmentOptions: StringOption[];
  roleOptions: StringOption[];
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function UserTableFilter({
  filters,
  onApply,
  departmentOptions,
  roleOptions,
  autoApply = false,
  iconOnly = false,
}: UserTableFiltersProps) {
  return (
    <FilterDropdown<UserFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(SYSTEM.user.labels.name)}>
          <StringFieldFilterItem<UserFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(SYSTEM.user.labels.department)}
        >
          <DepartmentFilterItem options={departmentOptions} />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SYSTEM.user.labels.role)}>
          <RoleFilterItem options={roleOptions} />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SYSTEM.user.labels.status)}>
          <StatusFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
