"use client";

import { useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import type { Guest } from "@/lib/types";
import { formatAmountInput, onlyDigits } from "@/lib/format";
import ConfirmModal from "./ConfirmModal";

const PAGE_SIZE = 10;
const RELATIONS = ["가족·친척", "친구", "직장", "지인", "기타"];
const REL_COLOR: Record<string, string> = {
  "가족·친척": "#9E4B67",
  "친구": "#C58BA0",
  "직장": "#B08D4C",
  "지인": "#C9B88A",
  "기타": "#B9B3A8",
};

type GuestTableProps = {
  guests: Guest[];
  page: number;
  onPageChange: (page: number) => void;
  visible: boolean;
  onUpdate: (id: string, name: string, amount: number, relation?: string, memo?: string) => void;
  onDelete: (id: string) => void;
};

export default function GuestTable({
  guests,
  page,
  onPageChange,
  visible,
  onUpdate,
  onDelete,
}: GuestTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editRelation, setEditRelation] = useState("");
  const [editMemo, setEditMemo] = useState("");
  const [confirmSaveId, setConfirmSaveId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const totalPages = Math.max(1, Math.ceil(guests.length / PAGE_SIZE));
  const start = page * PAGE_SIZE;
  const pageGuests = guests.slice(start, start + PAGE_SIZE);

  function startEdit(guest: Guest) {
    setEditingId(guest.id);
    setEditName(guest.name);
    setEditAmount(String(guest.amount));
    setEditRelation(guest.relation ?? "");
    setEditMemo(guest.memo ?? "");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditName("");
    setEditAmount("");
    setEditRelation("");
    setEditMemo("");
  }

  function isEditValid() {
    const parsedAmount = Number(editAmount);
    return (
      editName.trim() !== "" &&
      editAmount !== "" &&
      !Number.isNaN(parsedAmount) &&
      parsedAmount >= 0
    );
  }

  function confirmSaveEdit() {
    if (!confirmSaveId || !isEditValid()) return;
    onUpdate(
      confirmSaveId,
      editName.trim(),
      Number(editAmount),
      editRelation || undefined,
      editMemo.trim() || undefined,
    );
    setConfirmSaveId(null);
    cancelEdit();
  }

  const editingGuest = guests.find((g) => g.id === confirmSaveId);
  const deletingGuest = guests.find((g) => g.id === confirmDeleteId);

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-card p-4">
      {guests.length === 0 ? (
        <div className="flex flex-1 items-center justify-center text-sm text-sub">
          아직 등록된 축의금이 없습니다.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-[1fr_auto_auto] gap-2 border-b border-line px-2 pb-2 text-xs font-medium text-sub">
            <span>이름</span>
            <span className="text-right">금액</span>
            <span className="w-20 text-right">관리</span>
          </div>
          <div className="flex flex-1 flex-col divide-y divide-line/60">
            {pageGuests.map((guest) => (
              <div key={guest.id} className="px-2 py-2">
                {editingId === guest.id ? (
                  <div className="flex flex-col gap-2">
                    <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="rounded border border-line bg-white px-2 py-1 text-sm text-ink outline-none focus:border-gold"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        value={formatAmountInput(editAmount)}
                        onChange={(e) => setEditAmount(onlyDigits(e.target.value))}
                        className="tabular-nums w-28 rounded border border-line bg-white px-2 py-1 text-right text-sm text-ink outline-none focus:border-gold"
                      />
                      <div className="flex w-20 justify-end gap-0.5">
                        <IconBtn
                          onClick={() => setConfirmSaveId(guest.id)}
                          title="저장"
                          tone="gold"
                          disabled={!isEditValid()}
                        >
                          <Check size={15} />
                        </IconBtn>
                        <IconBtn onClick={cancelEdit} title="취소">
                          <X size={15} />
                        </IconBtn>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={editRelation}
                        onChange={(e) => setEditRelation(e.target.value)}
                        className="w-32 rounded border border-line bg-white px-2 py-1 text-xs text-ink outline-none focus:border-gold"
                      >
                        <option value="">관계 (선택)</option>
                        {RELATIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={editMemo}
                        onChange={(e) => setEditMemo(e.target.value)}
                        placeholder="메모 (선택)"
                        className="min-w-0 flex-1 rounded border border-line bg-white px-2 py-1 text-xs text-ink outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 text-sm">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-ink">{guest.name}</span>
                        {guest.relation && (
                          <span
                            className="rounded px-1.5 py-0.5 text-[11px]"
                            style={{
                              background: `${REL_COLOR[guest.relation] ?? "#B9B3A8"}1f`,
                              color: REL_COLOR[guest.relation] ?? "#B9B3A8",
                            }}
                          >
                            {guest.relation}
                          </span>
                        )}
                      </div>
                      {guest.memo && (
                        <div className="mt-0.5 truncate text-xs text-sub">
                          {guest.memo}
                        </div>
                      )}
                    </div>
                    <span className="tabular-nums text-right font-serif text-ink">
                      {visible ? `${guest.amount.toLocaleString("ko-KR")}원` : "••••••원"}
                    </span>
                    <div className="flex w-20 justify-end gap-0.5">
                      <IconBtn onClick={() => startEdit(guest)} title="수정">
                        <Pencil size={15} />
                      </IconBtn>
                      <IconBtn
                        onClick={() => setConfirmDeleteId(guest.id)}
                        title="삭제"
                        tone="rose"
                      >
                        <Trash2 size={15} />
                      </IconBtn>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-1 border-t border-line pt-3">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => onPageChange(page - 1)}
              className="rounded px-2 py-1 text-xs font-medium text-sub transition-colors hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              이전
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onPageChange(i)}
                className={`h-6 w-6 rounded-full text-xs font-medium transition-colors ${
                  i === page ? "bg-gold text-white" : "text-sub hover:bg-black/5"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              type="button"
              disabled={page === totalPages - 1}
              onClick={() => onPageChange(page + 1)}
              className="rounded px-2 py-1 text-xs font-medium text-sub transition-colors hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              다음
            </button>
          </div>
        </>
      )}

      {editingGuest && (
        <ConfirmModal
          title="수정 내용을 저장할까요?"
          description={`${editingGuest.name}의 정보를 수정한 내용으로 변경합니다.`}
          confirmLabel="저장"
          tone="gold"
          onConfirm={confirmSaveEdit}
          onCancel={() => setConfirmSaveId(null)}
        />
      )}

      {deletingGuest && (
        <ConfirmModal
          title="정말 삭제할까요?"
          description={`${deletingGuest.name}의 축의금 기록이 삭제되며 되돌릴 수 없습니다.`}
          confirmLabel="삭제"
          tone="rose"
          onConfirm={() => {
            onDelete(deletingGuest.id);
            setConfirmDeleteId(null);
          }}
          onCancel={() => setConfirmDeleteId(null)}
        />
      )}
    </div>
  );
}

function IconBtn({
  onClick,
  title,
  tone,
  disabled,
  children,
}: {
  onClick: () => void;
  title: string;
  tone?: "gold" | "rose";
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "gold"
      ? "text-gold hover:bg-gold/10"
      : tone === "rose"
        ? "text-rose hover:bg-rose-soft"
        : "text-sub hover:bg-black/5";

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors disabled:opacity-30 ${toneClass}`}
    >
      {children}
    </button>
  );
}
