import { useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import { ArrowRight, CheckCircle2, Eye } from 'lucide-react';
import { DIMENSIONS, INITIAL_RETURNING_HISTORY, getTier } from '../data/pcq12Data';

export default function LandingView({
  onStartAssessment,
  onOpenSample,
  onGoDashboard,
  hasHistory,
  isSampleMode,
}) {
  const [previewPeriodIndex, setPreviewPeriodIndex] = useState(1);
  const [selectedDimKey, setSelectedDimKey] = useState(DIMENSIONS[0].key);

  const previewRecord = INITIAL_RETURNING_HISTORY[previewPeriodIndex];
  const previewTier = getTier(previewRecord.total);
  const previewDelta =
    previewPeriodIndex === 1
      ? (INITIAL_RETURNING_HISTORY[1].total - INITIAL_RETURNING_HISTORY[0].total).toFixed(2)
      : null;

  const radarData = DIMENSIONS.map((d) => ({
    dimension: d.clinical,
    score: previewRecord.dimensions[d.key],
    fullMark: 6,
  }));

  const activeDim = DIMENSIONS.find((d) => d.key === selectedDimKey) || DIMENSIONS[0];

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 lg:py-20">
      {/* Hero Section: Editorial Value + Live App Frame */}
      <section className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1 className="animate-hero-copy text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#1F2421] sm:text-5xl">
            Ukur &amp; latih{' '}
            <span className="font-editorial font-medium italic text-[#4A6B5D]">
              modal psikologis
            </span>{' '}
            kerja Anda.
          </h1>

          <p className="animate-hero-delay-1 mt-5 max-w-xl text-base leading-relaxed text-[#525954] sm:text-lg">
            Asesmen PCQ-12 memetakan empat kapasitas mental yang bisa dilatih: Harapan, Keyakinan Diri, Daya Bangkit, dan Optimisme dalam satu ruang kerja.
          </p>

          <div className="animate-hero-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onStartAssessment}
              className="btn-tactile inline-flex items-center gap-2.5 rounded-xl bg-[#4A6B5D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#3D5A4E]"
            >
              <span>Mulai Asesmen PCQ-12</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {hasHistory && !isSampleMode ? (
              <button
                type="button"
                onClick={onGoDashboard}
                className="btn-tactile inline-flex items-center gap-2 rounded-xl border border-[#DCD7CC] bg-[#E6E3DA] px-5 py-3.5 text-sm font-semibold text-[#1F2421] hover:bg-[#DCD7CC]/80"
              >
                <span>Buka Dashboard Saya</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSample}
                className="btn-tactile inline-flex items-center gap-2 rounded-xl border border-[#DCD7CC] bg-[#EDEAE2] px-5 py-3.5 text-sm font-semibold text-[#1F2421] hover:bg-[#E6E3DA]"
              >
                <Eye className="h-4 w-4 text-[#4A6B5D]" />
                <span>Lihat Contoh Dashboard</span>
              </button>
            )}
          </div>

          <dl className="animate-hero-delay-2 mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[#DCD7CC] pt-6 text-xs">
            <div>
              <dt className="tabular-nums text-sm font-semibold text-[#1F2421]">12 Butir · 3 Menit</dt>
              <dd className="mt-0.5 text-[#525954]">Skala Likert 1–6 tervalidasi</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[#1F2421]">4 Pilar HERO</dt>
              <dd className="mt-0.5 text-[#525954]">Peta kekuatan &amp; prioritas</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[#1F2421]">Latihan Mikro</dt>
              <dd className="mt-0.5 text-[#525954]">Modul 5–8 menit &amp; coach</dd>
            </div>
          </dl>
        </div>

        {/* Live Interactive Product Preview Frame */}
        <div className="animate-hero-frame lg:col-span-6">
          <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-5 shadow-[0_14px_34px_-18px_rgba(31,36,33,0.18)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD7CC] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#1F2421]">Pratinjau Hasil PCQ-12</p>
                <p className="text-[11px] text-[#525954]">Simulasi perubahan Pre → Post Training</p>
              </div>

              <div
                role="tablist"
                aria-label="Periode simulasi skor"
                className="inline-flex rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-1 text-xs"
              >
                {INITIAL_RETURNING_HISTORY.map((item, idx) => {
                  const active = previewPeriodIndex === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPreviewPeriodIndex(idx)}
                      className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                        active
                          ? 'bg-[#4A6B5D] text-white'
                          : 'text-[#525954] hover:text-[#1F2421]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
              <div className="h-56 w-full sm:col-span-7">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#CFC9BC" />
                    <PolarAngleAxis
                      dataKey="dimension"
                      tick={{ fill: '#1F2421', fontSize: 11, fontWeight: 600 }}
                    />
                    <PolarRadiusAxis domain={[0, 6]} tick={false} axisLine={false} />
                    <Radar
                      dataKey="score"
                      stroke="#4A6B5D"
                      strokeWidth={2.2}
                      fill="#4A6B5D"
                      fillOpacity={0.26}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3 sm:col-span-5">
                <div className="rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="tabular-nums text-2xl font-bold tracking-tight text-[#1F2421]">
                      {previewRecord.total.toFixed(2)}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${previewTier.bg} ${previewTier.text}`}>
                      {previewTier.label}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#525954]">
                    {previewDelta
                      ? `Naik +${previewDelta} poin dari Pre-Training`
                      : 'Skor awal sebelum latihan mikro'}
                  </p>
                </div>

                <div className="space-y-2">
                  {DIMENSIONS.map((d) => {
                    const val = previewRecord.dimensions[d.key];
                    const widthPct = `${(val / 6) * 100}%`;
                    return (
                      <div key={d.key} className="text-xs">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="font-medium text-[#1F2421]">{d.clinical}</span>
                          <span className="tabular-nums font-semibold text-[#4A6B5D]">
                            {val.toFixed(2)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCD7CC]">
                          <div
                            className="h-full rounded-full bg-[#4A6B5D] transition-all duration-300"
                            style={{ width: widthPct }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4 HERO Scenario Explorer */}
      <section className="mt-20 border-t border-[#DCD7CC] pt-14 lg:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#1F2421] sm:text-3xl">
              Empat Pilar HERO dalam Situasi Kerja Nyata
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525954]">
              Pilih tiap pilar untuk melihat bagaimana kapasitas psikologis bekerja saat menghadapi hambatan nyata di kantor dan latihan hariannya.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Selector Rail */}
          <div
            role="tablist"
            aria-label="Pilih pilar HERO"
            className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {DIMENSIONS.map((dim) => {
              const selected = dim.key === selectedDimKey;
              return (
                <button
                  key={dim.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedDimKey(dim.key)}
                  className={`flex items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors duration-150 ${
                    selected
                      ? 'border-[#4A6B5D] bg-[#E6E3DA] text-[#1F2421]'
                      : 'border-[#DCD7CC] bg-[#F6F5F1] text-[#525954] hover:bg-[#EDEAE2] hover:text-[#1F2421]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#1F2421]">{dim.label}</span>
                      <span className="font-mono-code rounded border border-[#DCD7CC] bg-[#F6F5F1] px-1.5 py-0.5 text-[11px] font-medium text-[#4A6B5D]">
                        {dim.clinical}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525954]">{dim.shortDesc}</p>
                  </div>
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 transition-opacity ${
                      selected ? 'text-[#4A6B5D] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Focused Workplace Scenario + Practice Panel */}
          <div
            key={activeDim.key}
            role="tabpanel"
            aria-live="polite"
            className="animate-panel-swap flex flex-col justify-between rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCD7CC] pb-4">
                <h3 className="text-xl font-semibold text-[#1F2421]">
                  {activeDim.label} ({activeDim.clinical})
                </h3>
                <span className="rounded-full bg-[#EBF0ED] px-3 py-1 text-xs font-semibold text-[#344E43]">
                  Bisa dilatih bertahap
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#4A6B5D]">Contoh Situasi di Tempat Kerja</p>
                <blockquote className="font-editorial mt-2 text-lg leading-relaxed text-[#1F2421] sm:text-xl">
                  “{activeDim.workplaceExample}”
                </blockquote>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-5">
              <p className="text-xs font-semibold text-[#4A6B5D]">Rekomendasi Latihan Mikro</p>
              <p className="mt-1 text-sm font-semibold text-[#1F2421]">{activeDim.actionTitle}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525954]">{activeDim.actionDesc}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
