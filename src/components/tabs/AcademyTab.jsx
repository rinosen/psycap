import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Clock, Sparkles } from 'lucide-react';
import { COURSES, DIMENSIONS } from '../../data/pcq12Data';

export default function AcademyTab({ completedCourses, courseNotes, onCompleteCourse }) {
  const [expandedId, setExpandedId] = useState(COURSES[0].id);
  const [drafts, setDrafts] = useState(() => courseNotes || {});

  const toggleCourse = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleSaveCourse = (e, course) => {
    e.preventDefault();
    const note = (drafts[course.id] ?? courseNotes?.[course.id] ?? '').trim();
    onCompleteCourse(course, note);
    setExpandedId(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#1F2421]">Akademi &amp; Latihan Mikro</h2>
            <p className="mt-1 text-xs text-[#525954]">
              Buka salah satu modul, ikuti 3 langkah ringkasnya, lalu catat 1 rencana aksi kerja Anda.
            </p>
          </div>
          <span className="tabular-nums rounded-full border border-[#DCD7CC] bg-[#F6F5F1] px-3.5 py-1.5 text-xs font-semibold text-[#4A6B5D]">
            {completedCourses.length} / {COURSES.length} Modul Selesai
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {COURSES.map((course) => {
          const dim = DIMENSIONS.find((d) => d.key === course.dimension);
          const done = completedCourses.includes(course.id);
          const isOpen = expandedId === course.id;
          const savedNote = courseNotes?.[course.id] ?? '';
          const draftValue = drafts[course.id] ?? savedNote;

          return (
            <div
              key={course.id}
              className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA]/85 p-5 shadow-xs transition-colors hover:bg-[#E6E3DA]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md border border-[#DCD7CC] bg-[#F6F5F1] px-2.5 py-0.5 font-semibold text-[#4A6B5D]">
                      {dim.clinical}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#525954]">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </span>
                    <span className="tabular-nums inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A6B5D]">
                      <Sparkles className="h-3 w-3" />+{course.points} Pts
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1F2421]">{course.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525954]">{course.summary}</p>
                </div>

                <div className="flex items-center gap-2">
                  {done && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD7CC] bg-[#F6F5F1] px-3 py-1 text-xs font-semibold text-[#4A6B5D]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Selesai
                    </span>
                  )}

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleCourse(course.id)}
                    className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold ${
                      isOpen
                        ? 'border border-[#DCD7CC] bg-[#F6F5F1] text-[#1F2421]'
                        : done
                          ? 'border border-[#DCD7CC] bg-[#F6F5F1] text-[#1F2421] hover:bg-[#EDEAE2]'
                          : 'bg-[#4A6B5D] text-white hover:bg-[#3D5A4E]'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{isOpen ? 'Tutup Modul' : done ? 'Lihat Refleksi' : 'Mulai Latihan'}</span>
                    {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {savedNote && !isOpen && (
                <div className="mt-4 rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-4 py-3 text-xs text-[#1F2421]">
                  <span className="font-semibold text-[#4A6B5D]">Rencana Anda: </span>
                  <span className="text-[#525954]">{savedNote}</span>
                </div>
              )}

              {isOpen && (
                <div className="animate-panel-swap mt-5 border-t border-[#DCD7CC] pt-5">
                  <h4 className="text-xs font-bold text-[#1F2421]">3 Langkah Praktis di Tempat Kerja</h4>
                  <ol className="mt-3 space-y-2.5 text-xs text-[#1F2421]">
                    {course.steps.map((step, idx) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="tabular-nums flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4A6B5D] text-[11px] font-semibold text-white">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed text-[#525954]">{step}</span>
                      </li>
                    ))}
                  </ol>

                  <form onSubmit={(e) => handleSaveCourse(e, course)} className="mt-5 rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor={`note-${course.id}`} className="text-xs font-semibold text-[#1F2421]">
                        {course.reflectionLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => setDrafts((prev) => ({ ...prev, [course.id]: course.quickDraft }))}
                        className="text-[11px] font-semibold text-[#4A6B5D] underline decoration-[#4A6B5D]/40 hover:text-[#3D5A4E]"
                      >
                        Gunakan contoh draf
                      </button>
                    </div>
                    <textarea
                      id={`note-${course.id}`}
                      rows={2}
                      value={draftValue}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [course.id]: e.target.value }))}
                      placeholder={course.reflectionPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#DCD7CC] bg-[#FAF9F6] p-3 text-xs text-[#1F2421] outline-none transition focus:border-[#4A6B5D]"
                    />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] text-[#525954]">
                        Catatan tersimpan di perangkat Anda dan dapat diperbarui kapan saja.
                      </span>
                      <button
                        type="submit"
                        className="btn-tactile rounded-xl bg-[#4A6B5D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3D5A4E]"
                      >
                        {done ? 'Perbarui Refleksi' : `Simpan & Selesaikan (+${course.points} Pts)`}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
