import { components, type MenuListProps } from "react-select";
import { SelectField, type SelectOption } from "./SelectField";

const options: SelectOption[] = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
];

function CustomMenuList(props: MenuListProps<SelectOption, false>) {
  const { children } = props;

  return (
    <components.MenuList {...props}>
      {children}

      <div
        className="bottomAction"
        onMouseDown={(e) => {
          e.preventDefault();
          window.location.href = "/manage-frameworks";
        }}
      >
        + Manage frameworks
      </div>
    </components.MenuList>
  );
}

export function SelectFieldBottomActionDemo() {
  return (
    <div style={{ padding: 24, maxWidth: 400 }}>
      <SelectField
        fullWidth
        options={options}
        placeholder="Select framework"
        components={{ MenuList: CustomMenuList }}
      />
    </div>
  );
}
