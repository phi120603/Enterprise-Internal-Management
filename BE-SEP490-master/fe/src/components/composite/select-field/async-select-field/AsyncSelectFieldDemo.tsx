import { AsyncSelectField } from "./AsyncSelectField";
import { type SelectOption } from "../SelectField";

type User = {
  id: number;
  name: string;
};

const USERS: User[] = [
  { id: 1, name: "Alice Johnson" },
  { id: 2, name: "Bob Smith" },
  { id: 3, name: "Charlie Brown" },
  { id: 4, name: "David Lee" },
  { id: 5, name: "Emma Wilson" },
  { id: 6, name: "Frank Miller" },
  { id: 7, name: "Grace Kim" },
  { id: 8, name: "Henry Davis" },
];

function fakeSearchUsers(input: string): Promise<SelectOption<number>[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = USERS.filter((u) =>
        u.name.toLowerCase().includes(input.toLowerCase()),
      );

      resolve(
        filtered.map((u) => ({
          label: u.name,
          value: u.id,
        })),
      );
    }, 700);
  });
}

export function AsyncSelectFieldDemo() {
  const loadOptions = async (inputValue: string) => {
    return fakeSearchUsers(inputValue);
  };

  return (
    <div style={{ width: 1000 }}>
      <AsyncSelectField<number>
        placeholder="Search users..."
        loadOptions={loadOptions}
        defaultOptions
        fullWidth
        cacheOptions
        loadingMessage={() => "Searching..."}
        noOptionsMessage={() => "No users found"}
      />
    </div>
  );
}
