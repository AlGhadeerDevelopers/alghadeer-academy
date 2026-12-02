"use client";
import React, { useState, useEffect } from "react";
import {
  Keyboard, Code2, Cpu, Smartphone, Palette, TrendingUp, BarChart3, Cloud,
  Shield, Briefcase, GraduationCap, Gamepad2, BookOpen, UserPlus, Award,
  Sun, Moon, Volume2, VolumeX, ArrowRight, Clock, Upload, CheckCircle2
} from "lucide-react";
import { ACADEMY_COURSES, AcademyCourse } from "@/lib/courses";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Background3D } from "@/components/Background3D";
import { TypingStudio } from "@/components/TypingStudio";
import { WordRushGame } from "@/components/WordRushGame";
import { CertificateStudio, CertRecord } from "@/components/CertificateStudio";
import { playSFX, setSfxEnabled } from "@/lib/sound";

const PALETTES: Record<string, string> = {
  emerald: "#10b981", sapphire: "#3b82f6", amethyst: "#a855f7", amber: "#f59e0b", rose: "#f43f5e"
};

const COURSE_ICONS: Record<AcademyCourse["iconName"], typeof Keyboard> = {
  keyboard: Keyboard, code: Code2, cpu: Cpu, smartphone: Smartphone, palette: Palette,
  trending: TrendingUp, chart: BarChart3, cloud: Cloud, shield: Shield, briefcase: Briefcase,
};

export default function AcademyPortalPage() {
  const [tab, setTab] = useState<"hub" | "typing" | "game" | "lms" | "register" | "certs">("hub");
  const [dark, setDark] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const [paletteKey, setPaletteKey] = useState("emerald");
  const [sfx, setSfx] = useState(true);
  const [selectedSlug, setSelectedSlug] = useState("fullstack-web-nextjs");
  const [quizAns, setQuizAns] = useState<Record<number, number>>({});
  const [quizMsg, setQuizMsg] = useState("");
  const [asgMsg, setAsgMsg] = useState("");
  const [regMsg, setRegMsg] = useState("");
  const [student, setStudent] = useState({ name: "Guest Student", rollNo: "NOT-ENROLLED", batch: "Q1-2027" });
  const [certs, setCerts] = useState<CertRecord[]>([]);
  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) return;
    const loadCerts = () => {
      supabase!.from("issued_certificates").select("*").order("created_at", { ascending: false }).limit(20).then(({ data }) => {
        if (data) setCerts(data.map((c: Record<string, string>) => ({
          certId: c.cert_code, studentName: c.recipient_name, rollNo: c.cert_code, batch: "Official Batch",
          course: c.course_or_project, metrics: c.metrics_summary || c.cert_code, issueDate: c.issue_date
        })));
      });
    };
    loadCerts();
    const ch = supabase.channel("academy-certs-live").on("postgres_changes", { event: "*", schema: "public", table: "issued_certificates" }, loadCerts).subscribe();
    return () => { supabase?.removeChannel(ch); };
  }, []);
  const [activeCertIdx, setActiveCertIdx] = useState(0);

  const [regForm, setRegForm] = useState({
    full_name: "", father_name: "", cnic_or_bform: "", whatsapp: "", email: "",
    city: "Layyah", address: "", qualification: "Intermediate (ICS)", course_slug: "english-typing-mastery", batch_code: "Q1-2027"
  });
  const [asgForm, setAsgForm] = useState({ title: "", url: "", notes: "" });

  const accent = PALETTES[paletteKey];
  const activeCourse = ACADEMY_COURSES.find((c) => c.slug === selectedSlug) || ACADEMY_COURSES[0];

  const unlockCert = async (courseTitle: string, extra: string) => {
    const certId = `AGDS-CERT-2026-${String(certs.length + 1).padStart(3, "0")}`;
    const rec: CertRecord = {
      certId, studentName: student.name.toUpperCase(), rollNo: student.rollNo, batch: student.batch,
      course: courseTitle, metrics: `Roll No: ${student.rollNo}   •   ${extra}   •   Issued: 01 Dec 2026`, issueDate: "01 Dec 2026"
    };
    if (supabase && isSupabaseConfigured) {
      await supabase.from("issued_certificates").insert([{
        cert_code: certId, cert_type: "typing_exam", recipient_name: rec.studentName,
        course_or_project: courseTitle, metrics_summary: rec.metrics
      }]);
    }
    setCerts((prev) => [rec, ...prev]);
    setActiveCertIdx(0);
    setTab("certs");
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const roll = `AGDS-STD-2026-${Math.floor(100 + Math.random() * 899)}`;
    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.from("academy_students").insert([{ roll_no: roll, ...regForm }]);
      if (error) { setRegMsg(`Error: ${error.message}`); return; }
    }
    setStudent({ name: regForm.full_name, rollNo: roll, batch: regForm.batch_code });
    playSFX("pass");
    setRegMsg(`Enrolled successfully. Official Roll No: ${roll} synced to CEO ERP.`);
  };

  const handleAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supabase && isSupabaseConfigured) {
      await supabase.from("academy_assignments").insert([{
        student_roll_no: student.rollNo, course_slug: selectedSlug,
        project_title: asgForm.title, submission_url: asgForm.url, notes: asgForm.notes
      }]);
    }
    playSFX("combo");
    setAsgMsg("Submitted to CEO ERP Approval Queue. Once approved, your QR certificate unlocks automatically.");
    setAsgForm({ title: "", url: "", notes: "" });
  };

  const navItems = [
    { id: "hub", label: "Academy Hub", Icon: GraduationCap },
    { id: "typing", label: "Typing Studio", Icon: Keyboard },
    { id: "game", label: "3D Word Rush", Icon: Gamepad2 },
    { id: "lms", label: "10 Courses LMS", Icon: BookOpen },
    { id: "register", label: "Batch Admission", Icon: UserPlus },
    { id: "certs", label: "QR Certificates", Icon: Award },
  ] as const;

  return (
    <div className={dark ? "dark min-h-screen bg-[#070d12] text-slate-100 relative" : "min-h-screen bg-[#f4f7f6] text-slate-900 relative"}>
      <Background3D palette={paletteKey} dark={dark} />
      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6">
        <header className="sticky top-3 z-50 flex flex-wrap items-center justify-between gap-3 p-3.5 mb-6 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border border-white/60 dark:border-slate-800 shadow-lg">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setTab("hub")}>
            <img src="/brand/logo.png" alt="Al Ghadeer Logo" className="w-11 h-11 rounded-full object-contain" />
            <div>
              <h1 className="font-extrabold text-base leading-tight">Al Ghadeer Academy</h1>
              <p className="text-[11px] font-bold" style={{ color: accent }}>SECP 0368510 • {student.name} ({student.rollNo})</p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-1">
            {navItems.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => { playSFX("key"); setTab(id); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition"
                style={tab === id ? { background: accent, color: "#fff" } : {}}
              >
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            {Object.entries(PALETTES).map(([k, hex]) => (
              <button key={k} onClick={() => setPaletteKey(k)} className={`w-4 h-4 rounded-full border border-slate-400 transition-transform ${paletteKey === k ? "scale-125" : ""}`} style={{ background: hex }} aria-label={k} />
            ))}
            <button onClick={() => setDark(!dark)} aria-label="Toggle Theme" className="p-2 rounded-full border border-slate-300/60 dark:border-slate-700">
              {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button onClick={() => { const n = !sfx; setSfx(n); setSfxEnabled(n); }} aria-label="Toggle Sound" className="p-2 rounded-full border border-slate-300/60 dark:border-slate-700">
              {sfx ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {tab === "hub" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACADEMY_COURSES.map((c) => {
              const Icon = COURSE_ICONS[c.iconName];
              return (
                <div key={c.slug} onClick={() => { setSelectedSlug(c.slug); setTab(c.slug === "english-typing-mastery" ? "typing" : "lms"); }} className="cursor-pointer p-5 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-md hover:-translate-y-1 transition flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accent}1A`, color: accent }}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ background: `${accent}18`, color: accent }}>{c.batch} • 3 Months</span>
                    </div>
                    <h2 className="font-extrabold text-base">{c.title}</h2>
                    <p className="text-xs opacity-75 mt-1.5 leading-relaxed">{c.desc}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-800 text-xs font-bold">
                    <span>PKR {c.feePkr.toLocaleString()}</span>
                    <span className="inline-flex items-center gap-1" style={{ color: accent }}>Launch <ArrowRight className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "typing" && <TypingStudio studentName={student.name} accent={accent} onPassExam={(wpm, acc) => unlockCert("English Business Typing & Digital Productivity Examination", `Speed: ${wpm} Net WPM   •   Accuracy: ${acc}%`)} />}

        {tab === "game" && <WordRushGame studentName={student.name} batch={student.batch} accent={accent} />}

        {tab === "lms" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 space-y-4">
              <select value={selectedSlug} onChange={(e) => { setSelectedSlug(e.target.value); setQuizAns({}); setQuizMsg(""); }} className="w-full p-2.5 rounded-xl border font-bold text-slate-900 bg-white">
                {ACADEMY_COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
              </select>
              <div className="space-y-2">
                {activeCourse.modules.map((m, i) => <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold">Module 0{i+1}: {m}</div>)}
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="inline-flex items-center gap-1.5 font-extrabold text-sm"><Clock className="w-4 h-4" style={{ color: accent }} /> Timed MCQ Assessment (Pass &gt;= 75%)</h3>
                {activeCourse.quiz.map((q, qi) => (
                  <div key={qi} className="space-y-1.5">
                    <div className="text-xs font-bold">Q{qi+1}. {q.q}</div>
                    {q.opts.map((o, oi) => (
                      <button key={oi} onClick={() => setQuizAns({ ...quizAns, [qi]: oi })} className="block w-full text-left px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold" style={quizAns[qi] === oi ? { borderColor: accent, background: `${accent}22` } : {}}>{o}</button>
                    ))}
                  </div>
                ))}
                <button onClick={() => {
                  const ok = activeCourse.quiz.filter((q, i) => quizAns[i] === q.ans).length;
                  const pct = Math.round((ok / activeCourse.quiz.length) * 100);
                  playSFX(pct >= 75 ? "pass" : "error");
                  setQuizMsg(pct >= 75 ? `Passed (${pct}%). Submit your practical project for CEO approval.` : `Score ${pct}%. Minimum 75% required.`);
                }} className="px-4 py-2 rounded-xl text-white text-xs font-extrabold" style={{ background: accent }}>Submit Quiz</button>
                {quizMsg && <p className="text-xs font-bold" style={{ color: accent }}>{quizMsg}</p>}
              </div>
            </div>

            <form onSubmit={handleAssignment} className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 space-y-3 h-fit">
              <h3 className="inline-flex items-center gap-2 font-extrabold text-base"><Upload className="w-4 h-4" style={{ color: accent }} /> Practical Project / Assignment Upload</h3>
              <input required placeholder="Project Title" value={asgForm.title} onChange={(e) => setAsgForm({ ...asgForm, title: e.target.value })} className="w-full p-2.5 rounded-xl border text-slate-900 bg-white text-sm" />
              <input required type="url" placeholder="GitHub / Figma / Drive URL" value={asgForm.url} onChange={(e) => setAsgForm({ ...asgForm, url: e.target.value })} className="w-full p-2.5 rounded-xl border text-slate-900 bg-white text-sm" />
              <textarea placeholder="Project notes..." value={asgForm.notes} onChange={(e) => setAsgForm({ ...asgForm, notes: e.target.value })} className="w-full p-2.5 rounded-xl border text-slate-900 bg-white text-sm" rows={3} />
              <button type="submit" className="w-full py-2.5 rounded-xl text-white font-extrabold text-sm" style={{ background: accent }}>Submit to CEO Approval Queue</button>
              {asgMsg && <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600"><CheckCircle2 className="w-4 h-4" /> {asgMsg}</p>}
            </form>
          </div>
        )}

        {tab === "register" && (
          <form onSubmit={handleRegister} className="p-6 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-slate-200/60 dark:border-slate-800 shadow-md grid grid-cols-1 md:grid-cols-2 gap-4">
            <h2 className="md:col-span-2 inline-flex items-center gap-2 text-xl font-extrabold"><UserPlus className="w-5 h-5" style={{ color: accent }} /> 3-Month Quarterly Batch Admission (Q1–Q4)</h2>
            <input required placeholder="Full Name" value={regForm.full_name} onChange={(e) => setRegForm({ ...regForm, full_name: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white" />
            <input required placeholder="Father's Name" value={regForm.father_name} onChange={(e) => setRegForm({ ...regForm, father_name: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white" />
            <input required placeholder="CNIC / B-Form" value={regForm.cnic_or_bform} onChange={(e) => setRegForm({ ...regForm, cnic_or_bform: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white" />
            <input required placeholder="WhatsApp Number" value={regForm.whatsapp} onChange={(e) => setRegForm({ ...regForm, whatsapp: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white" />
            <input required type="email" placeholder="Email Address" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white" />
            <input required placeholder="City" value={regForm.city} onChange={(e) => setRegForm({ ...regForm, city: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white" />
            <input required placeholder="Full Residential Address" value={regForm.address} onChange={(e) => setRegForm({ ...regForm, address: e.target.value })} className="md:col-span-2 p-2.5 rounded-xl border text-slate-900 bg-white" />
            <select value={regForm.course_slug} onChange={(e) => setRegForm({ ...regForm, course_slug: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white">
              {ACADEMY_COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
            <select value={regForm.batch_code} onChange={(e) => setRegForm({ ...regForm, batch_code: e.target.value })} className="p-2.5 rounded-xl border text-slate-900 bg-white">
              <option value="Q4-2026">Batch Q4-2026</option><option value="Q1-2027">Batch Q1-2027</option><option value="Q2-2027">Batch Q2-2027</option><option value="Q3-2027">Batch Q3-2027</option>
            </select>
            <button type="submit" className="md:col-span-2 py-3 rounded-xl text-white font-extrabold" style={{ background: accent }}>Complete Admission &amp; Sync to CEO ERP</button>
            {regMsg && <p className="md:col-span-2 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600"><CheckCircle2 className="w-4 h-4" /> {regMsg}</p>}
          </form>
        )}

        {tab === "certs" && (
          <div className="p-6 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-slate-200/60 dark:border-slate-800 shadow-md space-y-4">
            <div className="flex flex-wrap gap-2">
              {certs.map((c, i) => (
                <button key={c.certId} onClick={() => setActiveCertIdx(i)} className="px-3 py-1.5 rounded-xl border text-xs font-mono font-bold" style={i === activeCertIdx ? { background: accent, color: "#fff", borderColor: "transparent" } : {}}>
                  {c.certId} — {c.studentName}
                </button>
              ))}
            </div>
            {certs[activeCertIdx] ? <CertificateStudio cert={certs[activeCertIdx]} accent={accent} /> : <p className="text-sm opacity-75 py-8 text-center">No certificates unlocked yet. Pass the Typing Exam (&gt;=35 WPM, &gt;=85% Acc) or complete a course project for CEO approval.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
