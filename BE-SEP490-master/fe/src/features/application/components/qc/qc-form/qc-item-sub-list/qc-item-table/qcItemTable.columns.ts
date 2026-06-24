export function getQcItemTableColumns() {
  return [
    { key: "code", minWidth: 120 },
    { key: "name", minWidth: 180 },
    { key: "qualify", minWidth: 220 },
    { key: "importedQuantity", minWidth: 120 },
    { key: "passedQuantity", minWidth: 120 },
    { key: "failedQuantity", minWidth: 140 },
      { key: "note", minWidth: 240 },
  ];
}
