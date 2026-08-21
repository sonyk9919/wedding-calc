export function onlyDigits(value: string): string {
  return value.replace(/[^0-9]/g, "");
}

export function formatAmountInput(value: string): string {
  const digits = onlyDigits(value);
  return digits ? Number(digits).toLocaleString("ko-KR") : "";
}
