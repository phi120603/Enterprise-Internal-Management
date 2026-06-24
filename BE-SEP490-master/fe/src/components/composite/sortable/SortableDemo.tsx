import { useState } from "react";
import { SortableRoot } from "./SortableRoot";
import { SortableItem } from "./sortable-item";
import { DragHandle } from "./drag-handle/DragHandle";
import { useSortable } from "./useSortable";
import { SortableOverlay } from "./sortable-overlay";

type DemoItem = {
  id: string;
  label: string;
};

const INITIAL_ITEMS: DemoItem[] = [
  { id: "1", label: "First item" },
  { id: "2", label: "Second item" },
  { id: "3", label: "Third item" },
  { id: "4", label: "Fourth item" },
];

export function SortableDemo() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  return (
    <div style={{ width: 300 }}>
      <SortableRoot<DemoItem>
        items={items}
        setItems={(newItems) => {
          setItems(newItems);

          console.log(
            "New order:",
            newItems.map((i) => i.id),
          );
        }}
        getId={(item) => item.id}
        overlay={
          <SortableOverlay<DemoItem>
            renderItem={(item) => <DemoCard item={item} />}
          />
        }
      >
        <SortableContent />
      </SortableRoot>
    </div>
  );
}

function SortableContent() {
  const { items } = useSortable<DemoItem>();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        width: "100%",
      }}
    >
      {items.map((item) => (
        <SortableItem key={item.id} id={item.id}>
          <DemoCard item={item} />
        </SortableItem>
      ))}
    </div>
  );
}

function DemoCard({ item }: { item: DemoItem }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        padding: "10px 14px",
        border: "1px solid var(--ui-border)",
        borderRadius: 6,
        background: "var(--ui-bg)",
      }}
    >
      <DragHandle />

      <span>{item.label}</span>

      <button onClick={() => alert(item.label)} style={{ marginLeft: "auto" }}>
        Action
      </button>
    </div>
  );
}
