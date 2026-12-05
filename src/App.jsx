import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Toast from './components/Toast';
import LandingView from './components/LandingView';
import AssessmentWizard from './components/AssessmentWizard';
import RegisterView from './components/RegisterView';
import DashboardLayout from './components/DashboardLayout';
import OverviewTab from './components/tabs/OverviewTab';
import AcademyTab from './components/tabs/AcademyTab';
import WorkContextTab from './components/tabs/WorkContextTab';
import SupportTab from './components/tabs/SupportTab';
import {
  INITIAL_CHAT,
  INITIAL_ORG_DOCS,
  INITIAL_RETURNING_HISTORY,
  generateCoachReply,
  scoreAssessment,
} from './data/pcq12Data';

const STORAGE_KEY = 'psycap-workspace:v1';

function loadSavedWorkspace() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const [saved] = useState(() => loadSavedWorkspace());
  const toastTimerRef = useRef(null);

  // Semua user baru mulai di landing, atau langsung bisa membuka riwayat tersimpan
  const [stage, setStage] = useState('landing'); // 'landing' | 'assessment' | 'register' | 'dashboard'
  const [activeTab, setActiveTab] = useState('overview');

  const [user, setUser] = useState(() => saved?.user ?? null);
  const [history, setHistory] = useState(() => saved?.history ?? []);
  const [points, setPoints] = useState(() => saved?.points ?? 0);
  const [completedCourses, setCompletedCourses] = useState(() => saved?.completedCourses ?? []);
  const [courseNotes, setCourseNotes] = useState(() => saved?.courseNotes ?? {});
  const [orgDocs, setOrgDocs] = useState(() => saved?.orgDocs ?? INITIAL_ORG_DOCS);
  const [messages, setMessages] = useState(() => saved?.messages ?? INITIAL_CHAT);
  const [bookedSlot, setBookedSlot] = useState(() => saved?.bookedSlot ?? null);
  const [isSampleMode, setIsSampleMode] = useState(() => saved?.isSampleMode ?? false);

  const [toast, setToast] = useState('');
  const [pendingResult, setPendingResult] = useState(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      const payload = {
        user,
        history,
        points,
        completedCourses,
        courseNotes,
        orgDocs,
        messages,
        bookedSlot,
        isSampleMode,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Abaikan jika penyimpanan browser diblokir
    }
  }, [user, history, points, completedCourses, courseNotes, orgDocs, messages, bookedSlot, isSampleMode]);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3200);
  };

  const handleCompleteAssessment = (answers) => {
    const result = scoreAssessment(answers);

    // Jika sebelumnya di mode contoh, reset agar skor asli user menjadi riwayat bersih
    if (isSampleMode || !user) {
      setIsSampleMode(false);
      setPendingResult(result);
      setStage('register');
      showToast('Asesmen selesai · Ringkasan HERO Anda siap');
      return;
    }

    const label = `Evaluasi #${history.length + 1}`;
    const entry = {
      id: Date.now().toString(),
      label,
      date: 'Hari ini',
      total: result.total,
      dimensions: result.dimensions,
    };
    setHistory((prev) => [...prev, entry]);
    setPoints((p) => p + 100);
    setStage('dashboard');
    setActiveTab('overview');
    showToast('+100 Poin · Evaluasi PCQ-12 baru dicatat');
  };

  const handleRegister = (accountData) => {
    setUser(accountData);
    setIsSampleMode(false);

    if (pendingResult) {
      const entry = {
        id: Date.now().toString(),
        label: 'Pre-Training',
        date: 'Hari ini',
        total: pendingResult.total,
        dimensions: pendingResult.dimensions,
      };
      setHistory([entry]);
      setPoints(100);
      setCompletedCourses([]);
      setCourseNotes({});
      setBookedSlot(null);
      setPendingResult(null);
    }

    setStage('dashboard');
    setActiveTab('overview');
    showToast(`Selamat datang, ${accountData.name} · +100 Poin PCQ-12`);
  };

  const handleOpenSampleDashboard = () => {
    setUser({ name: 'Contoh Peserta', email: 'contoh@ruangkerja.id' });
    setHistory(INITIAL_RETURNING_HISTORY);
    setPoints(250);
    setCompletedCourses(['c1']);
    setCourseNotes({
      c1: 'Jika vendor utama terlambat, saya aktifkan daftar pemasok cadangan tier-2 sesuai SOP-12.',
    });
    setOrgDocs(INITIAL_ORG_DOCS);
    setMessages(INITIAL_CHAT);
    setBookedSlot(null);
    setIsSampleMode(true);
    setStage('dashboard');
    setActiveTab('overview');
    showToast('Menampilkan pratinjau data contoh Pre → Post Training');
  };

  const handleExitSampleMode = () => {
    setUser(null);
    setHistory([]);
    setPoints(0);
    setCompletedCourses([]);
    setCourseNotes({});
    setOrgDocs(INITIAL_ORG_DOCS);
    setMessages(INITIAL_CHAT);
    setBookedSlot(null);
    setIsSampleMode(false);
    setStage('landing');
    showToast('Pratinjau ditutup · Siap memulai asesmen Anda');
  };

  const handleCompleteCourse = (course, reflectionNote) => {
    if (reflectionNote?.trim()) {
      setCourseNotes((prev) => ({ ...prev, [course.id]: reflectionNote.trim() }));
    }
    if (completedCourses.includes(course.id)) {
      showToast('Catatan refleksi diperbarui');
      return;
    }
    setCompletedCourses((prev) => [...prev, course.id]);
    setPoints((p) => p + course.points);
    showToast(`+${course.points} Poin · Latihan ${course.title} selesai`);
  };

  const handleAddOrgDoc = (doc) => {
    setOrgDocs((prev) => [doc, ...prev]);
    setPoints((p) => p + 40);
    showToast('+40 Poin · Kesepakatan tim ditambahkan');
  };

  const handleSendMessage = (text) => {
    const latestResult = history.length > 0 ? history[history.length - 1] : null;
    const userMsg = { id: Date.now().toString(), sender: 'user', text, time: 'Baru saja' };
    const reply = {
      id: (Date.now() + 1).toString(),
      sender: 'coach',
      text: generateCoachReply(text, latestResult),
      time: 'Baru saja',
    };
    setMessages((prev) => [...prev, userMsg, reply]);
  };

  const handleBookSlot = (slot) => {
    setBookedSlot(slot);
    showToast(`Sesi konsultasi diajukan: ${slot}`);
  };

  const handleSubmitFeedback = () => {
    setPoints((p) => p + 20);
    showToast('+20 Poin · Masukan terkirim');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F5F1] text-[#1F2421]">
      <Header
        stage={stage}
        points={points}
        user={user}
        isSampleMode={isSampleMode}
        onGoLanding={() => setStage('landing')}
        onStartTest={() => setStage('assessment')}
        onExitSample={handleExitSampleMode}
      />

      <div id="main-content" className="flex-1">
        {stage === 'landing' && (
          <LandingView
            onStartAssessment={() => setStage('assessment')}
            onOpenSample={handleOpenSampleDashboard}
            onGoDashboard={() => setStage('dashboard')}
            hasHistory={history.length > 0}
            isSampleMode={isSampleMode}
          />
        )}

        {stage === 'assessment' && (
          <AssessmentWizard
            onComplete={handleCompleteAssessment}
            onCancel={() => setStage(history.length > 0 ? 'dashboard' : 'landing')}
          />
        )}

        {stage === 'register' && (
          <RegisterView
            onRegister={handleRegister}
            assessmentSummary={pendingResult}
          />
        )}

        {stage === 'dashboard' && history.length > 0 && (
          <DashboardLayout
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            isSampleMode={isSampleMode}
            onStartRealTest={() => setStage('assessment')}
            onExitSample={handleExitSampleMode}
          >
            {activeTab === 'overview' && (
              <OverviewTab
                history={history}
                onGoAcademy={() => setActiveTab('academy')}
                onStartTest={() => setStage('assessment')}
              />
            )}
            {activeTab === 'academy' && (
              <AcademyTab
                completedCourses={completedCourses}
                courseNotes={courseNotes}
                onCompleteCourse={handleCompleteCourse}
              />
            )}
            {activeTab === 'work' && (
              <WorkContextTab orgDocs={orgDocs} onAddOrgDoc={handleAddOrgDoc} />
            )}
            {activeTab === 'support' && (
              <SupportTab
                latestResult={history[history.length - 1]}
                messages={messages}
                bookedSlot={bookedSlot}
                onBookSlot={handleBookSlot}
                onSendMessage={handleSendMessage}
                onSubmitFeedback={handleSubmitFeedback}
              />
            )}
          </DashboardLayout>
        )}
      </div>

      <footer className="border-t border-[#DCD7CC] py-6 text-center text-xs text-[#525954]">
        Instrumen PCQ-12 untuk penelitian resmi atau implementasi komersial memerlukan izin pemegang hak cipta (Mind Garden, Inc.).
      </footer>

      <Toast message={toast} />
    </div>
  );
}
