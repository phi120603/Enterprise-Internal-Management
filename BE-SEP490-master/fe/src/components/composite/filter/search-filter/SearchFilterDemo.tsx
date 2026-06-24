import { useState, useMemo } from "react";
import { SearchFilter } from "./SearchFilter";

const users = ["Alice", "Bob", "Charlie", "David", "Evelyn", "Frank", "Grace"];

export function SearchFilterDemo() {
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase();

    return users.filter((user) => user.toLowerCase().includes(q));
  }, [search]);

  return (
    <div style={{ width: 300 }}>
      <SearchFilter
        value={search}
        onChange={setSearch}
        placeholder="Search users"
      />

      <ul style={{ marginTop: 12 }}>
        {filteredUsers.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
    </div>
  );
}
