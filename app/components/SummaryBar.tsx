import { Download, Eye, EyeOff } from "lucide-react";

type SummaryBarProps = {
  total: number;
  count: number;
  visible: boolean;
  onToggleVisible: () => void;
  onExportCsv: () => void;
};

export default function SummaryBar({
  total,
  count,
  visible,
  onToggleVisible,
  onExportCsv,
}: SummaryBarProps) {
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-1 flex items-center gap-1.5">
            <span className="text-xs text-sub">총 축의금</span>
            <button
              type="button"
              onClick={onToggleVisible}
              title={visible ? "금액 숨기기" : "금액 보기"}
              aria-label={visible ? "금액 숨기기" : "금액 보기"}
              className="flex h-6 w-6 items-center justify-center rounded-md text-sub transition-colors hover:bg-black/5"
            >
              {visible ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          <div className="tabular-nums font-serif text-3xl text-ink">
            {visible ? `${total.toLocaleString("ko-KR")}원` : "••••••••원"}
          </div>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="tabular-nums text-xl text-ink">{count}</span>
          <span className="text-sm text-sub">명</span>
        </div>
      </div>
      <div className="mt-4 flex gap-2 border-t border-line pt-4">
        <button
          type="button"
          onClick={onExportCsv}
          className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-black/5"
        >
          <Download size={13} /> CSV 내보내기
        </button>
      </div>
    </div>
  );
}
