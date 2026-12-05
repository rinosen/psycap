import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DIMENSIONS, LIKERT_SCALE, PCQ12_ITEMS } from '../data/pcq12Data';

export default function AssessmentWizard({ onComplete, onCancel }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [pendingValue, setPendingValue] = useState(null);
  const timerRef = useRef(null);

  const item = PCQ12_ITEMS[index];
  const dim = DIMENSIONS.find((d) => d.key === item.dimension);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const selectValue = useCallback(
    (val) => {
      if (pendingValue !== null) return;
      const next = { ...answers, [item.id]: val };
      setAnswers(next);
      setPendingValue(val);

      timerRef.current = window.setTimeout(() => {
        setPendingValue(null);
        if (index < PCQ12_ITEMS.length - 1) {
          setIndex((prev) => prev + 1);
        } else {
          onComplete(next);
        }
      }, 170);
    },
    [answers, index, item.id, onComplete, pendingValue]
  );

  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key >= '1' && e.key <= '6') {
        selectValue(Number(e.key));
      } else if (e.key === 'ArrowLeft' && index > 0 && pendingValue === null) {
        setIndex((prev) => prev - 1);
      } else if (
        e.key === 'ArrowRight' &&
        answers[item.id] !== undefined &&
        index < PCQ12_ITEMS.length - 1 &&
        pendingValue === null
      ) {
        setIndex((prev) => prev + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [answers, index, item.id, pendingValue, selectValue]);

  const activeDimIndex = DIMENSIONS.findIndex((d) => d.key === item.dimension);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-2xl flex-col justify-center px-6 py-10">
      {/* Segmented Pillar Progress */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-[#525954]">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 transition hover:text-[#1F2421]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali</span>
          </button>
          <span className="tabular-nums">
            Butir {index + 1} dari {PCQ12_ITEMS.length}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5" aria-label="Progres 4 pilar HERO">
          {DIMENSIONS.map((d, dIdx) => {
            const isPast = dIdx < activeDimIndex;
            const isCurrent = dIdx === activeDimIndex;
            const dimItems = PCQ12_ITEMS.filter((i) => i.dimension === d.key);
            const posInDim = isCurrent ? dimItems.findIndex((i) => i.id === item.id) : 0;
            const currentPct = isCurrent ? ((posInDim + 1) / dimItems.length) * 100 : 0;
            return (
              <div key={d.key} className="space-y-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E6E3DA]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isPast ? 'w-full bg-[#4A6B5D]' : isCurrent ? 'bg-[#4A6B5D]' : 'w-0'
                    }`}
                    style={isCurrent ? { width: `${currentPct}%` } : undefined}
                  />
                </div>
                <span
                  className={`block truncate text-[11px] font-medium ${
                    isCurrent ? 'text-[#4A6B5D] font-semibold' : 'text-[#525954]'
                  }`}
                >
                  {d.clinical}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Question Surface */}
      <div
        key={item.id}
        className="animate-panel-swap rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA]/85 p-6 shadow-xs sm:p-9"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-md border border-[#DCD7CC] bg-[#F6F5F1] px-2.5 py-1 text-xs font-semibold text-[#4A6B5D]">
            {dim.label} ({dim.clinical})
          </span>
          <span className="text-[11px] text-[#525954]">Jawab sesuai kondisi minggu ini</span>
        </div>

        <h1 className="mb-8 text-xl font-medium leading-relaxed text-[#1F2421] sm:text-2xl">
          {item.text}
        </h1>

        <div className="grid gap-2.5" role="radiogroup" aria-label={item.text}>
          {LIKERT_SCALE.map((opt) => {
            const activeVal = pendingValue ?? answers[item.id];
            const selected = activeVal === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => selectValue(opt.value)}
                className={`btn-tactile group flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm ${
                  selected
                    ? 'border-[#4A6B5D] bg-[#4A6B5D] font-medium text-white shadow-xs'
                    : 'border-[#DCD7CC] bg-[#F6F5F1] text-[#1F2421] hover:border-[#4A6B5D]/60 hover:bg-[#EDEAE2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${
                      selected
                        ? 'border-white text-white'
                        : 'border-[#C8C2B4] text-transparent group-hover:border-[#4A6B5D]'
                    }`}
                  >
                    {selected && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </span>
                  <span>{opt.label}</span>
                </div>
                <kbd
                  className={`font-mono-code tabular-nums rounded-md border px-2 py-0.5 text-xs transition ${
                    selected
                      ? 'border-white/30 bg-white/20 text-white'
                      : 'border-[#DCD7CC] bg-[#E6E3DA] text-[#525954]'
                  }`}
                >
                  {opt.value}
                </kbd>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCD7CC] pt-4 text-xs text-[#525954]">
          <div className="flex items-center gap-4">
            {index > 0 && (
              <button
                type="button"
                onClick={() => setIndex((prev) => prev - 1)}
                className="inline-flex items-center gap-1 font-medium transition hover:text-[#1F2421]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Sebelumnya</span>
              </button>
            )}
            {answers[item.id] !== undefined && index < PCQ12_ITEMS.length - 1 && (
              <button
                type="button"
                onClick={() => setIndex((prev) => prev + 1)}
                className="inline-flex items-center gap-1 font-medium text-[#4A6B5D] transition hover:text-[#3D5A4E]"
              >
                <span>Lanjut</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <span className="text-[11px]">Pintasan keyboard: tekan angka 1–6</span>
        </div>
      </div>
    </main>
  );
}
