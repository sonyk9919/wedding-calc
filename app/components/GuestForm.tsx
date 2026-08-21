"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { formatAmountInput, onlyDigits } from "@/lib/format";

const QUICK_AMOUNTS = [30000, 50000, 70000, 100000, 150000, 200000];
const RELATIONS = ["가족·친척", "친구", "직장", "지인", "기타"];

type GuestFormProps = {
  onAdd: (name: string, amount: number, relation?: string, memo?: string) => void;
};

export default function GuestForm({ onAdd }: GuestFormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [relation, setRelation] = useState("");
  const [memo, setMemo] = useState("");
  const [error, setError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const trimmedName = name.trim();
    const parsedAmount = Number(amount);

    if (!trimmedName) {
      setError("이름을 입력해주세요.");
      return;
    }
    if (amount === "" || Number.isNaN(parsedAmount) || parsedAmount < 0) {
      setError("올바른 금액을 입력해주세요.");
      return;
    }

    onAdd(trimmedName, parsedAmount, relation || undefined, memo.trim() || undefined);
    setName("");
    setAmount("");
    setRelation("");
    setMemo("");
    setError("");
    nameInputRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-card p-4"
    >
      <div className="flex flex-col gap-2.5">
        <input
          ref={nameInputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름"
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-gold"
        />

        <div>
          <input
            type="text"
            inputMode="numeric"
            value={formatAmountInput(amount)}
            onChange={(e) => setAmount(onlyDigits(e.target.value))}
            placeholder="금액"
            className="tabular-nums w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-gold"
          />
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {QUICK_AMOUNTS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmount(String(v))}
                className="tabular-nums rounded-full border border-line px-2.5 py-1 text-xs text-sub transition-colors hover:bg-black/5"
              >
                {(v / 10000).toLocaleString()}만
              </button>
            ))}
          </div>
        </div>

        <select
          value={relation}
          onChange={(e) => setRelation(e.target.value)}
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-gold"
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
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="메모 (선택)"
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-gold"
        />
      </div>

      <button
        type="submit"
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <Plus size={16} /> 추가
      </button>
      {error && <p className="mt-2 text-xs text-rose">{error}</p>}
    </form>
  );
}
