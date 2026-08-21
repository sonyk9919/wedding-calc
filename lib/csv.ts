import type { Guest } from "./types";

function escapeCsvField(field: string): string {
  return `"${field.replace(/"/g, '""')}"`;
}

export function exportGuestsToCsv(guests: Guest[]): void {
  const header = ["이름", "금액", "금액(표시용)", "관계", "메모", "등록일시"];
  const rows = guests.map((guest) => [
    guest.name,
    String(guest.amount),
    `${guest.amount.toLocaleString("ko-KR")}원`,
    guest.relation ?? "",
    guest.memo ?? "",
    new Date(guest.createdAt).toLocaleString("ko-KR"),
  ]);

  const total = guests.reduce((sum, guest) => sum + guest.amount, 0);
  const totalRow = ["합계", String(total), `${total.toLocaleString("ko-KR")}원`, "", "", ""];

  const csvContent = [header, ...rows, totalRow]
    .map((row) => row.map(escapeCsvField).join(","))
    .join("\r\n");

  const blob = new Blob(["﻿" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);

  const date = new Date().toISOString().slice(0, 10);
  const link = document.createElement("a");
  link.href = url;
  link.download = `wedding-calc-${date}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
