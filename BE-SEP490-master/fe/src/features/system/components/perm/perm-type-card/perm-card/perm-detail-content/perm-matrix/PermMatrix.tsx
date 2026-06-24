import { useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TABLE_CELL_ALIGN,
} from "@/components/composite/table";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type PermItemUi } from "@/features/system/entities/perm-item";
import styles from "./PermMatrix.module.css";

type Props = {
  permItems: PermItemUi[];
  onChange?: (id: string, permit: boolean) => void;
};

const PERM = LOCALE_KEYS.system.perm;

export function PermMatrix({ permItems, onChange }: Props) {
  const { roles, departments, permitMap } = useMemo(() => {
    const roleMap = new Map<string, string>();
    const deptMap = new Map<string, string>();
    const permitMap = new Map<string, boolean>();

    for (const item of permItems) {
      roleMap.set(item.roleId, item.roleName);
      deptMap.set(item.departmentId, item.departmentName);
      permitMap.set(`${item.departmentId}::${item.roleId}`, item.permit);
    }

    return {
      roles: Array.from(roleMap, ([id, name]) => ({ id, name })),
      departments: Array.from(deptMap, ([id, name]) => ({ id, name })),
      permitMap,
    };
  }, [permItems]);

  const isReadOnly = !onChange;

  function handleChange(deptId: string, roleId: string, checked: boolean) {
    if (!onChange) return;
    const item = permItems.find(
      (i) => i.departmentId === deptId && i.roleId === roleId,
    );
    if (item) {
      onChange(item.id, checked);
    }
  }

  return (
    <Table.Wrapper scrollX>
      <Table>
        <Table.Header>
          <Table.Row hoverable={false}>
            <Table.Head className={styles.deptHeader}>
              {translateKey(PERM.labels.department)}
            </Table.Head>
            {roles.map((role) => (
              <Table.Head key={role.id} align={TABLE_CELL_ALIGN.center}>
                {role.name}
              </Table.Head>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {departments.map((dept) => (
            <Table.Row key={dept.id} hoverable={false}>
              <Table.Cell className={styles.deptCell}>{dept.name}</Table.Cell>
              {roles.map((role) => (
                <Table.Cell key={role.id} align={TABLE_CELL_ALIGN.center}>
                  <Checkbox
                    checked={
                      permitMap.get(`${dept.id}::${role.id}`) ?? false
                    }
                    readOnly={isReadOnly}
                    disabled={isReadOnly}
                    onChange={
                      isReadOnly
                        ? undefined
                        : (e) => handleChange(dept.id, role.id, e.target.checked)
                    }
                  />
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
