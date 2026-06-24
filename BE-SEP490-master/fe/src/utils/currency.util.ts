export function roundTo(value: number, decimals: number): number {
  return parseFloat(value.toFixed(decimals));
}

export function formatVnd(amount: number): string {
  return amount.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
}
