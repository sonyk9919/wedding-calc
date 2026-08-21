type ConfirmModalProps = {
  title: string;
  description: string;
  confirmLabel: string;
  tone?: "gold" | "rose";
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  title,
  description,
  confirmLabel,
  tone = "rose",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const confirmClass =
    tone === "gold" ? "bg-gold hover:opacity-90" : "bg-rose hover:opacity-90";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-card p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-serif text-lg text-ink">{title}</h2>
        <p className="mt-1.5 text-sm text-sub">{description}</p>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-line py-2.5 text-sm text-ink transition-colors hover:bg-black/5"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 rounded-xl py-2.5 text-sm text-white transition-opacity ${confirmClass}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
