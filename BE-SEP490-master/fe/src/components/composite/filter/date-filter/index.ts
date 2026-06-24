import { DateFilterRoot } from "./DateFilterRoot";
import { DateFilterPicker } from "./DateFilterPicker";
import { DateFilterSelect } from "./DateFilterSelect";

type DateFilterComponent = typeof DateFilterRoot & {
  Select: typeof DateFilterSelect;
  Picker: typeof DateFilterPicker;
};

const DateFilter = DateFilterRoot as DateFilterComponent;
DateFilter.Select = DateFilterSelect;
DateFilter.Picker = DateFilterPicker;

export { DateFilter };
export { DateFilterDemo } from "./DateFilterDemo";
