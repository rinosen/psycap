import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, CheckCircle2, PhoneCall, Send } from 'lucide-react';
import { COACH_SLOTS, DIMENSIONS } from '../../data/pcq12Data';

export default function SupportTab({
  latestResult,
  messages,
  bookedSlot,
  onBookSlot,
  onSendMessage,
  onSubmitFeedback,
}) {
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(COACH_SLOTS[0]);
  const [showSlotPicker, setShowSlotPicker] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages.length]);

  const lowestKey = latestResult
    ? Object.entries(latestResult.dimensions).sort((a, b) => a[1] - b[1])[0][0]
    : 'hope';
  const lowestDim = DIMENSIONS.find((d) => d.key === lowestKey) || DIMENSIONS[0];

  const starters = [
    `Skor ${lowestDim.label} saya ${latestResult ? latestResult.dimensions[lowestKey].toFixed(2) : '3.50'}. Latihan harian apa yang paling realistis?`,
    'Bagaimana cara memulihkan fokus saat beban revisi datang bertubi-tubi?',
  ];

  const handleSend = (text) => {
    const content = (text ?? input).trim();
    if (!content) return;
    onSendMessage(content);
    if (!text) setInput('');
  };

  const handleFeedback = (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    onSubmitFeedback(feedback.trim());
    setFeedback('');
    setFeedbackSent(true);
  };

  const handleConfirmSlot = () => {
    onBookSlot(selectedSlot);
    setShowSlotPicker(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Chat Area */}
      <div className="flex flex-col rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] lg:col-span-2">
        <div className="border-b border-[#DCD7CC] px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#4A6B5D]" />
            <h3 className="text-sm font-bold text-[#1F2421]">Konsultasi Pendampingan Coach Kerja</h3>
          </div>
          <p className="mt-0.5 text-xs text-[#525954]">Dr. Rina Kusuma (Psikolog Kerja) · Aman &amp; Rahasia</p>
        </div>

        <div className="min-h-[300px] max-h-[420px] flex-1 space-y-3.5 overflow-y-auto p-6">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[85%] rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'ml-auto border-[#4A6B5D] bg-[#4A6B5D] text-white shadow-xs'
                  : 'border-[#DCD7CC] bg-[#F6F5F1] text-[#1F2421] shadow-xs'
              }`}
            >
              <p>{m.text}</p>
              <span
                className={`mt-1 block text-[10px] ${
                  m.sender === 'user' ? 'text-white/80' : 'text-[#525954]'
                }`}
              >
                {m.time}
              </span>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="border-t border-[#DCD7CC] p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {starters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleSend(s)}
                className="rounded-lg border border-[#DCD7CC] bg-[#F6F5F1] px-2.5 py-1 text-left text-[11px] text-[#525954] transition hover:border-[#4A6B5D] hover:text-[#4A6B5D]"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <label htmlFor="coach-input" className="sr-only">Pertanyaan untuk coach kerja</label>
            <input
              id="coach-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik pertanyaan atau situasi kerja Anda..."
              className="flex-1 rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] px-3.5 py-2.5 text-xs text-[#1F2421] outline-none transition focus:border-[#4A6B5D]"
            />
            <button
              type="submit"
              className="btn-tactile flex items-center gap-1.5 rounded-xl bg-[#4A6B5D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#3D5A4E]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Kirim</span>
            </button>
          </form>
        </div>
      </div>

      {/* Support Info & Inline Booking + Feedback */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-5 shadow-xs">
          <div className="flex items-center gap-2 text-[#4A6B5D]">
            <PhoneCall className="h-4 w-4" />
            <h4 className="text-xs font-bold">Jadwal Sesi Mendalam</h4>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#525954]">
            Diskusikan hasil PCQ-12 secara privat selama 30 menit bersama psikolog kerja mitra perusahaan.
          </p>

          {bookedSlot ? (
            <div className="mt-4 rounded-xl border border-[#4A6B5D]/35 bg-[#EBF0ED] p-3.5 text-xs text-[#344E43]">
              <div className="flex items-center gap-1.5 font-semibold">
                <CalendarCheck className="h-4 w-4" />
                <span>Jadwal Diajukan</span>
              </div>
              <p className="mt-1 font-medium">{bookedSlot}</p>
              <button
                type="button"
                onClick={() => setShowSlotPicker(true)}
                className="mt-2 text-[11px] font-semibold underline"
              >
                Ubah jadwal
              </button>
            </div>
          ) : (
            !showSlotPicker && (
              <button
                type="button"
                onClick={() => setShowSlotPicker(true)}
                className="btn-tactile mt-4 w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] py-2.5 text-xs font-semibold text-[#1F2421] hover:bg-[#EDEAE2]"
              >
                Pilih Jadwal Sesi 30 Menit
              </button>
            )
          )}

          {showSlotPicker && (
            <div className="animate-panel-swap mt-4 space-y-2 border-t border-[#DCD7CC] pt-3">
              {COACH_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    selectedSlot === slot
                      ? 'border-[#4A6B5D] bg-[#4A6B5D] text-white'
                      : 'border-[#DCD7CC] bg-[#F6F5F1] text-[#1F2421] hover:bg-[#EDEAE2]'
                  }`}
                >
                  <span>{slot}</span>
                  {selectedSlot === slot && <CheckCircle2 className="h-3.5 w-3.5" />}
                </button>
              ))}
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowSlotPicker(false)}
                  className="flex-1 rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] py-2 text-xs font-medium text-[#525954] hover:text-[#1F2421]"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSlot}
                  className="btn-tactile flex-1 rounded-xl bg-[#4A6B5D] py-2 text-xs font-semibold text-white hover:bg-[#3D5A4E]"
                >
                  Konfirmasi
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#DCD7CC] bg-[#E6E3DA] p-5 shadow-xs">
          <h4 className="text-xs font-bold text-[#1F2421]">Beri Masukan Alat Ini</h4>
          <p className="mt-1 text-xs text-[#525954]">
            Bantu kami meningkatkan kegunaan instrumen ini di tempat kerja Anda.
          </p>
          <form onSubmit={handleFeedback} className="mt-3">
            <label htmlFor="tool-feedback" className="sr-only">Masukan alat</label>
            <textarea
              id="tool-feedback"
              rows={3}
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value);
                if (feedbackSent) setFeedbackSent(false);
              }}
              placeholder="Bagikan masukan atau kendala..."
              className="w-full rounded-xl border border-[#DCD7CC] bg-[#F6F5F1] p-2.5 text-xs text-[#1F2421] outline-none transition focus:border-[#4A6B5D]"
            />
            {feedbackSent && (
              <p className="mt-2 text-[11px] font-semibold text-[#4A6B5D]">
                Terima kasih — masukan Anda sudah dicatat.
              </p>
            )}
            <button
              type="submit"
              className="btn-tactile mt-2 w-full rounded-xl bg-[#4A6B5D] py-2 text-xs font-semibold text-white hover:bg-[#3D5A4E]"
            >
              Kirim Masukan (+20 Pts)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
