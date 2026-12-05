import { BarChart3, BookOpen, Briefcase, MessageSquareHeart, ArrowRight } from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Ringkasan & Statistik', icon: BarChart3 },
  { id: 'academy', label: 'Akademi & Kursus', icon: BookOpen },
  { id: 'work', label: 'Konteks Kerja', icon: Briefcase },
  { id: 'support', label: 'Pendampingan', icon: MessageSquareHeart },
];

export default function DashboardLayout({
  activeTab,
  onChangeTab,
  isSampleMode,
  onStartRealTest,
  onExitSample,
  children,
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      {isSampleMode && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#4A6B5D]/35 bg-[#EBF0ED] px-5 py-3.5 text-xs text-[#1F2421]">
          <div>
            <span className="font-semibold text-[#344E43]">Anda sedang melihat data contoh (Pre → Post Training).</span>{' '}
            <span className="text-[#525954]">Isi asesmen 12 butir untuk mengganti dengan skor pribadi Anda.</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExitSample}
              className="rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-3 py-2 font-medium text-[#1F2421] hover:bg-[#EDEAE2]"
            >
              Keluar Pratinjau
            </button>
            <button
              type="button"
              onClick={onStartRealTest}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-[#4A6B5D] px-4 py-2 font-semibold text-white hover:bg-[#3D5A4E]"
            >
              <span>Mulai Asesmen Asli</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Sidebar Nav */}
        <aside className="w-full shrink-0 md:w-60">
          <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA]/80 p-3 shadow-xs">
            <nav aria-label="Navigasi dashboard" className="flex flex-row gap-1.5 overflow-x-auto md:flex-col">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => onChangeTab(tab.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border border-[#DCD7CC] bg-[#F6F5F1] text-[#4A6B5D] shadow-xs'
                        : 'text-[#525954] hover:bg-[#F6F5F1]/60 hover:text-[#1F2421]'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-[#4A6B5D]' : 'text-[#525954]'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
