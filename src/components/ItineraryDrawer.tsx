import { useEffect } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { ITINERARY_CHECKLIST } from '../data/sapaContent';

interface ItineraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  checkedIds: string[];
  onToggleId: (id: string) => void;
  onReset: () => void;
}

export function ItineraryDrawer({
  isOpen,
  onClose,
  checkedIds,
  onToggleId,
  onReset,
}: ItineraryDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const total = ITINERARY_CHECKLIST.length;
  const completed = checkedIds.length;
  const progressPercent = Math.round((completed / total) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0d1613]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sổ tay hành trình khám phá Sa Pa"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-mist shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-mist-line px-6 py-5">
          <div>
            <p className="text-xs font-medium text-ink-muted">
              Sổ tay cá nhân
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
              Hành trình Sa Pa
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-mist-soft hover:text-ink"
            aria-label="Đóng sổ tay hành trình"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-mist-line bg-mist-soft/70 px-6 py-4">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Trải nghiệm đã đánh dấu</span>
            <span className="font-mono font-medium tabular-nums text-ink">
              {completed}/{total} ({progressPercent}%)
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-mist-line">
            <div
              className="h-full bg-ochre transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <p className="mb-4 text-xs leading-relaxed text-ink-muted">
            Đánh dấu những điểm dừng chân, món ăn và mùa hoa bạn muốn ghé thăm. Danh sách được lưu tự động trên trình duyệt.
          </p>
          <ul className="divide-y divide-mist-line">
            {ITINERARY_CHECKLIST.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <li key={item.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleId(item.id)}
                    className="group flex w-full cursor-pointer items-start gap-3.5 text-left"
                    aria-pressed={isChecked}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                        isChecked
                          ? 'border-pine bg-pine text-mist'
                          : 'border-mist-line bg-white group-hover:border-pine/60'
                      }`}
                    >
                      {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-ink-muted">{item.chapter}</p>
                      <p
                        className={`mt-0.5 text-sm font-medium leading-snug ${
                          isChecked ? 'text-ink-muted line-through' : 'text-ink'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.note}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-mist-line px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            disabled={completed === 0}
            className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Đặt lại</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-sm bg-pine px-4 py-2 text-xs font-medium text-mist transition-colors hover:bg-pine-light"
          >
            Hoàn tất
          </button>
        </div>
      </aside>
    </div>
  );
}
