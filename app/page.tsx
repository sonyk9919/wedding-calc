"use client";

import { useEffect, useMemo, useState } from "react";
import { Heart } from "lucide-react";
import SummaryBar from "./components/SummaryBar";
import GuestForm from "./components/GuestForm";
import GuestTable from "./components/GuestTable";
import { loadGuests, saveGuests } from "@/lib/storage";
import { exportGuestsToCsv } from "@/lib/csv";
import type { Guest } from "@/lib/types";

const PAGE_SIZE = 10;

export default function Home() {
  const [guests, setGuests] = useState<Guest[] | null>(null);
  const [visible, setVisible] = useState(false);
  const [page, setPage] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 최초 마운트 시 localStorage에서 1회 읽어오는 동기화
    setGuests(loadGuests());
  }, []);

  useEffect(() => {
    if (guests !== null) {
      saveGuests(guests);
    }
  }, [guests]);

  const guestList = useMemo(() => guests ?? [], [guests]);

  const total = useMemo(
    () => guestList.reduce((sum, g) => sum + g.amount, 0),
    [guestList],
  );

  const totalPages = Math.max(1, Math.ceil(guestList.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);

  function handleAdd(name: string, amount: number, relation?: string, memo?: string) {
    const newGuest: Guest = {
      id: crypto.randomUUID(),
      name,
      amount,
      relation,
      memo,
      createdAt: Date.now(),
    };
    setGuests((prev) => [...(prev ?? []), newGuest]);
    setPage(Math.floor(guestList.length / PAGE_SIZE));
  }

  function handleUpdate(
    id: string,
    name: string,
    amount: number,
    relation?: string,
    memo?: string,
  ) {
    setGuests((prev) =>
      (prev ?? []).map((g) =>
        g.id === id ? { ...g, name, amount, relation, memo } : g,
      ),
    );
  }

  function handleDelete(id: string) {
    setGuests((prev) => (prev ?? []).filter((g) => g.id !== id));
  }

  function handleExportCsv() {
    exportGuestsToCsv(guestList);
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 overflow-hidden px-4 py-6 sm:px-6 sm:py-8">
        <header className="shrink-0">
          <div className="mb-2 flex items-center gap-2 text-xs tracking-[0.2em] text-gold uppercase">
            <Heart size={13} fill="var(--gold)" strokeWidth={0} />
            <span>축의금 정산</span>
          </div>
          <h1 className="font-serif text-3xl leading-tight text-ink">
            축의금 장부
          </h1>
        </header>

        <SummaryBar
          total={total}
          count={guestList.length}
          visible={visible}
          onToggleVisible={() => setVisible((v) => !v)}
          onExportCsv={handleExportCsv}
        />
        <GuestForm onAdd={handleAdd} />
        <GuestTable
          guests={guestList}
          page={currentPage}
          onPageChange={setPage}
          visible={visible}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
