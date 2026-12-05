import { useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { DIMENSIONS, getTier } from '../data/pcq12Data';

export default function RegisterView({ onRegister, assessmentSummary }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const sortedDims = assessmentSummary
    ? Object.entries(assessmentSummary.dimensions).sort((a, b) => b[1] - a[1])
    : [];
  const topDim = sortedDims.length
    ? DIMENSIONS.find((d) => d.key === sortedDims[0][0])
    : DIMENSIONS[0];
  const lowDim = sortedDims.length
    ? DIMENSIONS.find((d) => d.key === sortedDims[sortedDims.length - 1][0])
    : DIMENSIONS[2];
  const tier = assessmentSummary ? getTier(assessmentSummary.total) : null;

  const radarData = assessmentSummary
    ? DIMENSIONS.map((d) => ({
        dimension: d.clinical,
        score: assessmentSummary.dimensions[d.key],
        fullMark: 6,
      }))
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Email dan kata sandi wajib diisi untuk menyimpan profil.');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }
    setError('');
    onRegister({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
      password,
    });
  };

  const handleGuestContinue = () => {
    onRegister({
      name: name.trim() || 'Peserta Tamu',
      email: 'tamu@lokal',
      isGuest: true,
    });
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-5xl items-center px-6 py-12">
      <div className="grid w-full gap-8 lg:grid-cols-12">
        {/* Immediate Payoff: 4-Pillar Mini Radar Teaser */}
        {assessmentSummary && (
          <section className="animate-panel-swap flex flex-col justify-between rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-[#1F2421]">
                  Ringkasan Awal HERO Anda
                </h1>
                {tier && (
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tier.bg} ${tier.text}`}>
                    {tier.label}
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="tabular-nums text-4xl font-bold tracking-tight text-[#1F2421]">
                  {assessmentSummary.total.toFixed(2)}
                </span>
                <span className="text-sm font-medium text-[#525954]">/ 6.00 skor rata-rata</span>
              </div>

              <div className="my-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#CFC9BC" />
                    <PolarAngleAxis
                      dataKey="dimension"
                      tick={{ fill: '#1F2421', fontSize: 12, fontWeight: 600 }}
                    />
                    <PolarRadiusAxis domain={[0, 6]} tick={false} axisLine={false} />
                    <Radar
                      dataKey="score"
                      stroke="#4A6B5D"
                      strokeWidth={2.2}
                      fill="#4A6B5D"
                      fillOpacity={0.28}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid gap-3 border-t border-[#DCD7CC] pt-4 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-3.5">
                <p className="font-medium text-[#525954]">Modal Terkuat</p>
                <p className="mt-1 font-semibold text-[#1F2421]">
                  {topDim.label} ({sortedDims[0][1].toFixed(2)})
                </p>
              </div>
              <div className="rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-3.5">
                <p className="font-medium text-[#525954]">Prioritas Latihan</p>
                <p className="mt-1 font-semibold text-[#4A6B5D]">
                  {lowDim.label} ({sortedDims[sortedDims.length - 1][1].toFixed(2)})
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Save Profile / Skip Gate */}
        <section
          className={`rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs sm:p-8 ${
            assessmentSummary ? 'lg:col-span-6' : 'mx-auto w-full max-w-lg lg:col-span-12'
          }`}
        >
          <h2 className="text-xl font-bold tracking-tight text-[#1F2421]">
            Simpan Hasil &amp; Buka Rencana Latihan
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#525954]">
            Buat profil lokal untuk memantau tren tes ulang, mencatat refleksi di Akademi, dan berkonsultasi dengan Coach Kerja.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="reg-name" className="mb-1 block text-xs font-semibold text-[#1F2421]">
                Nama Panggilan <span className="font-normal text-[#525954]">(Opsional)</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-[#525954]" />
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="contoh: Budi Pratama"
                  className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] py-2.5 pl-10 pr-3 text-sm text-[#1F2421] outline-none transition focus:border-[#4A6B5D] focus:ring-1 focus:ring-[#4A6B5D]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1 block text-xs font-semibold text-[#1F2421]">
                Alamat Email <span className="text-[#4A6B5D]">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#525954]" />
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@perusahaan.com"
                  className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] py-2.5 pl-10 pr-3 text-sm text-[#1F2421] outline-none transition focus:border-[#4A6B5D] focus:ring-1 focus:ring-[#4A6B5D]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-password" className="mb-1 block text-xs font-semibold text-[#1F2421]">
                Kata Sandi <span className="text-[#4A6B5D]">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#525954]" />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] py-2.5 pl-10 pr-10 text-sm text-[#1F2421] outline-none transition focus:border-[#4A6B5D] focus:ring-1 focus:ring-[#4A6B5D]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[#525954] hover:text-[#1F2421]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-tactile mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A6B5D] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#3D5A4E]"
            >
              <span>Simpan Profil &amp; Buka Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-4 flex flex-col items-center gap-2 border-t border-[#DCD7CC] pt-4 text-center">
            <button
              type="button"
              onClick={handleGuestContinue}
              className="text-xs font-semibold text-[#4A6B5D] underline decoration-[#4A6B5D]/40 transition hover:text-[#3D5A4E]"
            >
              Lewati pendaftaran &amp; langsung masuk sebagai tamu
            </button>
            <p className="text-[11px] text-[#525954]">
              Data asesmen &amp; catatan latihan tersimpan lokal di browser Anda.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
