import {
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, CalendarCheck, RotateCcw } from 'lucide-react';
import { DIMENSIONS, getTier } from '../../data/pcq12Data';

export default function OverviewTab({ history, onGoAcademy, onStartTest }) {
  const latest = history[history.length - 1];
  const prev = history.length > 1 ? history[history.length - 2] : null;
  const delta = prev ? Number((latest.total - prev.total).toFixed(2)) : null;
  const tier = getTier(latest.total);

  const radarData = DIMENSIONS.map((d) => ({
    dimension: d.clinical,
    score: latest.dimensions[d.key],
    fullMark: 6,
  }));

  const lowestDimKey = Object.entries(latest.dimensions).sort((a, b) => a[1] - b[1])[0][0];
  const lowestDim = DIMENSIONS.find((d) => d.key === lowestDimKey);

  return (
    <div className="space-y-6">
      {/* Top Summary Card */}
      <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-[#525954]">
              Skor Modal Psikologis ({latest.label} · {latest.date})
            </h2>
            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <span className="tabular-nums text-4xl font-bold tracking-tight text-[#1F2421]">
                {latest.total.toFixed(2)}
              </span>
              <span className="tabular-nums text-sm font-medium text-[#525954]">/ 6.00</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tier.bg} ${tier.text}`}>
                {tier.label}
              </span>
            </div>
          </div>

          {delta !== null && (
            <div className="rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-4 py-2.5 text-xs">
              <span className="tabular-nums font-semibold text-[#4A6B5D]">
                {delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2)}
              </span>{' '}
              <span className="text-[#525954]">sejak evaluasi sebelumnya</span>
            </div>
          )}
        </div>

        {/* 4 HERO Numeric Breakdown */}
        <div className="mt-6 grid gap-3 border-t border-[#DCD7CC] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIMENSIONS.map((d) => {
            const score = latest.dimensions[d.key];
            const isLowest = d.key === lowestDimKey;
            return (
              <div
                key={d.key}
                className={`rounded-xl border p-3.5 ${
                  isLowest
                    ? 'border-[#4A6B5D]/50 bg-[#EBF0ED]'
                    : 'border-[#DCD7CC] bg-[#F6F5F1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#1F2421]">{d.clinical}</span>
                  <span className="tabular-nums font-bold text-[#4A6B5D]">{score.toFixed(2)}</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCD7CC]">
                  <div
                    className="h-full rounded-full bg-[#4A6B5D]"
                    style={{ width: `${(score / 6) * 100}%` }}
                  />
                </div>
                <p className="mt-1.5 truncate text-[11px] text-[#525954]">{d.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#1F2421]">Keseimbangan 4 Pilar HERO</h3>
            <p className="text-xs text-[#525954]">Skala 1.00 (rendah) hingga 6.00 (kuat)</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#CFC9BC" />
                <PolarAngleAxis dataKey="dimension" tick={{ fill: '#1F2421', fontSize: 12, fontWeight: 500 }} />
                <PolarRadiusAxis domain={[0, 6]} tick={{ fill: '#525954', fontSize: 10 }} />
                <Radar dataKey="score" stroke="#4A6B5D" strokeWidth={2} fill="#4A6B5D" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#1F2421]">Tren Evaluasi Berkala</h3>
            <p className="text-xs text-[#525954]">
              {history.length > 1
                ? 'Dinamika skor total modal mental kerja antarperiode'
                : 'Titik awal tercatat — bandingkan lagi setelah latihan mikro'}
            </p>
          </div>

          {history.length > 1 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history}>
                  <CartesianGrid stroke="#CFC9BC" strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fill: '#525954', fontSize: 12 }} />
                  <YAxis domain={[1, 6]} tick={{ fill: '#525954', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#F6F5F1',
                      borderColor: '#DCD7CC',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#1F2421',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="#4A6B5D"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#4A6B5D', strokeWidth: 2, stroke: '#F6F5F1' }}
                    activeDot={{ r: 6, fill: '#3D5A4E' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#4A6B5D]">
                  <CalendarCheck className="h-4 w-4" />
                  <span>Baseline Terkunci: {latest.total.toFixed(2)} / 6.00</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#525954]">
                  Grafik tren mulai terbentuk setelah Anda melakukan evaluasi kedua. Selesaikan 1–2 latihan mikro di Akademi terlebih dulu, lalu lakukan tes ulang dalam 1–2 minggu untuk melihat dampaknya.
                </p>
              </div>

              <button
                type="button"
                onClick={onStartTest}
                className="btn-tactile mt-5 inline-flex w-fit items-center gap-1.5 rounded-xl border border-[#DCD7CC] bg-[#E6E3DA] px-4 py-2 text-xs font-semibold text-[#1F2421] hover:bg-[#DCD7CC]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#4A6B5D]" />
                <span>Catat Evaluasi Lanjutan</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recommended Action Priority */}
      <div className="rounded-2xl border border-[#DCD7CC] bg-[#EDEAE2] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#1F2421]">{lowestDim.actionTitle}</h3>
          <span className="rounded-full border border-[#DCD7CC] bg-[#F6F5F1] px-3 py-1 text-xs font-semibold text-[#4A6B5D]">
            Prioritas: {lowestDim.label} ({lowestDim.clinical})
          </span>
        </div>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#525954]">{lowestDim.actionDesc}</p>
        <button
          type="button"
          onClick={onGoAcademy}
          className="btn-tactile mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4A6B5D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#3D5A4E]"
        >
          <span>Latih di Akademi Mikro</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
