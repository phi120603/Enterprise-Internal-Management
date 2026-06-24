import { TableRoot } from "./TableRoot";
import { TableWrapper } from "./table-wrapper";
import { TableHeader } from "./table-header";
import { TableRow } from "./table-row";
import { TableHead } from "./table-head";
import { TableBody } from "./table-body";
import { TableCell } from "./table-cell";

import { Checkbox, CHECKBOX_VARIANTS } from "../../ui/checkbox";
import { Button, BUTTON_VARIANTS } from "../button/Button";
import { useSelection } from "@/hooks/core";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  salary: number;
};

const DATA: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    salary: 85000,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Editor",
    salary: 65000,
  },
  {
    id: 3,
    name: "Michael Lee",
    email: "michael@example.com",
    role: "Viewer",
    salary: 45000,
  },
];

export function TableDemo() {
  const ids = DATA.map((item) => item.id);

  const { toggle, toggleAll, isSelected, allSelected } = useSelection(ids);

  return (
    <TableWrapper scrollX>
      <TableRoot fullWidth>
        <TableHeader sticky>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={allSelected}
                onChange={toggleAll}
                variant={CHECKBOX_VARIANTS.primary}
              />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead align="right">Salary</TableHead>
            <TableHead align="center">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {DATA.map((user) => {
            const selected = isSelected(user.id);

            return (
              <TableRow key={user.id} selected={selected}>
                <TableCell>
                  <Checkbox
                    checked={selected}
                    onChange={() => toggle(user.id)}
                    variant={CHECKBOX_VARIANTS.primary}
                  />
                </TableCell>

                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>

                <TableCell align="right">
                  ${user.salary.toLocaleString()}
                </TableCell>

                <TableCell align="center">
                  <Button
                    variant={BUTTON_VARIANTS.primary}
                    onClick={() => alert(`Edit ${user.name}`)}
                  >
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </TableRoot>
    </TableWrapper>
  );
}
