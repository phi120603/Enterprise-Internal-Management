import { useState } from "react";
import { SearchBar } from "./SearchBar";

export function SearchBarDemo() {
  const [query, setQuery] = useState("");

  function handleSearch(value: string) {
    console.log("Searching:", value);
  }

  return (
    <div style={{ width: 320 }}>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSearch={handleSearch}
        placeholder="Search users"
      />
    </div>
  );
}
