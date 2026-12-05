import { useState } from 'react';
import { FileText, Plus, Search } from 'lucide-react';
import { WORK_ITEMS } from '../../data/pcq12Data';

const TYPES = ['Semua', 'Jobdesc', 'SOP', 'KPI'];

export default function WorkContextTab({ orgDocs, onAddOrgDoc }) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('Semua');
  const [unit, setUnit] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const filtered = WORK_ITEMS.filter((item) => {
    const matchesType = typeFilter === 'Semua' || item.type === typeFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.body.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!unit.trim() || !note.trim()) {
      setFormError('Isi nama unit dan catatan kesepakatan terlebih dahulu.');
      return;
    }
    setFormError('');
    onAddOrgDoc({ id: Date.now().toString(), unit: unit.trim(), note: note.trim() });
    setUnit('');
    setNote('');
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Header */}
      <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#1F2421]">Konteks Kerja: Jobdesc, SOP &amp; KPI</h2>
            <p className="mt-1 text-xs text-[#525954]">
              Kejelasan peran kerja menekan kebingungan target sehingga menguatkan Harapan (Hope) dan Keyakinan Diri (Efficacy).
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#525954]" />
            <input
              type="search"
              aria-label="Cari dokumen kerja"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari SOP, KPI, atau kode..."
              className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] py-2.5 pl-10 pr-3 text-xs text-[#1F2421] outline-none transition focus:border-[#4A6B5D] focus:ring-1 focus:ring-[#4A6B5D]"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {TYPES.map((t) => {
            const active = typeFilter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-[#4A6B5D] bg-[#4A6B5D] text-white'
                    : 'border-[#DCD7CC] bg-[#F6F5F1] text-[#525954] hover:text-[#1F2421]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* List of Work Items or Empty Search State */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA]/85 p-5 shadow-xs transition hover:bg-[#E6E3DA]"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-[#DCD7CC] bg-[#F6F5F1] px-2.5 py-0.5 text-xs font-semibold text-[#4A6B5D]">
                    {item.type}
                  </span>
                  <span className="font-mono-code text-xs text-[#525954]">{item.code}</span>
                </div>
                <span className="text-[11px] font-semibold text-[#4A6B5D]">Mendukung: {item.dimensionLink}</span>
              </div>
              <h3 className="text-sm font-bold text-[#1F2421]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#525954]">{item.body}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA]/60 p-8 text-center">
          <p className="text-sm font-semibold text-[#1F2421]">Dokumen tidak ditemukan</p>
          <p className="mt-1 text-xs text-[#525954]">
            Tidak ada dokumen yang cocok dengan kata kunci “{query}” pada kategori {typeFilter}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTypeFilter('Semua');
            }}
            className="btn-tactile mt-4 rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-4 py-2 text-xs font-semibold text-[#1F2421] hover:bg-[#EDEAE2]"
          >
            Tampilkan semua dokumen
          </button>
        </div>
      )}

      {/* Org Docs and Add Note Section */}
      <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs">
        <h3 className="text-base font-bold text-[#1F2421]">Kebijakan &amp; Catatan Tim Anda</h3>
        <p className="mt-1 text-xs text-[#525954]">
          Tambahkan aturan kerja atau kesepakatan jam fokus tim agar ritme kerja harian lebih terjaga.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {orgDocs.map((doc) => (
            <div key={doc.id} className="rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-4 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-[#4A6B5D]">
                <FileText className="h-3.5 w-3.5" />
                <span>{doc.unit}</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#525954]">{doc.note}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 border-t border-[#DCD7CC] pt-4">
          {formError && (
            <p role="alert" className="mb-3 text-xs font-medium text-red-700">
              {formError}
            </p>
          )}
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="doc-unit" className="sr-only">Nama Unit atau Tim</label>
              <input
                id="doc-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Nama Unit / Tim"
                className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-3.5 py-2 text-xs text-[#1F2421] outline-none transition focus:border-[#4A6B5D]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="doc-note" className="sr-only">Catatan kesepakatan tim</label>
              <input
                id="doc-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Catatan kesepakatan / jam fokus tanpa rapat..."
                className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-3.5 py-2 text-xs text-[#1F2421] outline-none transition focus:border-[#4A6B5D]"
              />
            </div>
          </div>
          <button
            type="submit"
            className="btn-tactile mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#4A6B5D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3D5A4E]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Catatan (+40 Pts)</span>
          </button>
        </form>
      </div>
    </div>
  );
}
