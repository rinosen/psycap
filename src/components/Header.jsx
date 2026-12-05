import { Award, LogOut, RotateCcw, User } from 'lucide-react';

export default function Header({
  stage,
  points,
  user,
  isSampleMode,
  onGoLanding,
  onStartTest,
  onExitSample,
}) {
  const level = Math.floor(points / 150) + 1;

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCD7CC] bg-[#F6F5F1]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#4A6B5D] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3.5">
        <button
          type="button"
          onClick={onGoLanding}
          className="group flex items-center gap-2.5 text-left text-base font-medium tracking-tight text-[#1F2421] transition hover:opacity-85"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#4A6B5D] transition-transform duration-200 group-hover:scale-110" />
          <span className="font-semibold tracking-tight">Ruang Kerja PsyCap</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {isSampleMode && (
            <button
              type="button"
              onClick={onExitSample}
              className="btn-tactile hidden items-center gap-1.5 rounded-full border border-[#4A6B5D]/40 bg-[#EBF0ED] px-3 py-1.5 text-xs font-semibold text-[#344E43] sm:inline-flex"
              title="Keluar dari pratinjau data contoh"
            >
              <span>Mode Pratinjau</span>
              <LogOut className="h-3.5 w-3.5" />
            </button>
          )}

          {user && (
            <div className="flex items-center gap-2 rounded-full border border-[#DCD7CC] bg-[#E6E3DA]/80 px-3 py-1.5 text-xs text-[#1F2421]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4A6B5D] text-[10px] font-semibold text-white">
                {user.name ? user.name.charAt(0).toUpperCase() : <User className="h-3 w-3" />}
              </span>
              <span className="max-w-[110px] truncate font-medium text-[#1F2421] sm:max-w-[160px]">
                {user.name || user.email}
              </span>
            </div>
          )}

          {stage === 'dashboard' && (
            <button
              type="button"
              onClick={onStartTest}
              className="btn-tactile hidden items-center gap-1.5 rounded-full border border-[#DCD7CC] bg-[#E6E3DA] px-3.5 py-1.5 text-xs font-medium text-[#1F2421] hover:bg-[#DCD7CC] sm:flex"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#4A6B5D]" />
              <span>{isSampleMode ? 'Mulai Tes Asli' : 'Ulangi Tes'}</span>
            </button>
          )}

          <div className="tabular-nums flex items-center gap-1.5 rounded-full border border-[#DCD7CC] bg-[#E6E3DA] px-3 py-1.5 text-xs font-medium text-[#1F2421]">
            <Award className="h-3.5 w-3.5 text-[#4A6B5D]" />
            <span>{points} Pts · Lvl {level}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
