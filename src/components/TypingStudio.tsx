"use client";
import React, { useState, useEffect, useCallback } from "react";
import { RotateCcw, Award, Activity, Gauge, Target, Clock, AlertCircle } from "lucide-react";
import { TYPING_LESSONS, KB_ROWS, FINGER_NAMES, FINGER_COLORS } from "@/lib/typingLessons";
import { playSFX } from "@/lib/sound";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export function TypingStudio({
  studentName,
  accent,
  onPassExam,
}: {
  studentName: string;
  accent: string;
  onPassExam: (wpm: number, acc: number) => void;
}) {
  const [lessonIdx, setLessonIdx] = useState(11);
  const [duration, setDuration] = useState(120);
  const [idx, setIdx] = useState(0);
  const [errors, setErrors] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [remain, setRemain] = useState(120);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [keyStats, setKeyStats] = useState<Record<string, { hits: number; misses: number }>>({});

  const text = TYPING_LESSONS[lessonIdx].text;

  const reset = useCallback((newDur = duration) => {
    setIdx(0); setErrors(0); setStarted(false); setFinished(false);
    setRemain(newDur); setKeyStats({});
  }, [duration]);

  const finishExam = useCallback(async (curIdx: number, curErr: number, curStart: number) => {
    setFinished(true);
    const mins = Math.max((Date.now() - curStart) / 60000, 1 / 60);
    const gross = Math.round((curIdx / 5) / mins);
    const net = Math.max(0, Math.round(gross - (curErr / Math.max(mins, 0.25)) * 0.4));
    const total = curIdx + curErr;
    const acc = total > 0 ? Number(((curIdx / total) * 100).toFixed(1)) : 100;
    const passed = net >= 35 && acc >= 85;
    playSFX(passed ? "pass" : "error");
    if (supabase && isSupabaseConfigured) {
      await supabase.from("typing_results").insert([{
        student_name: studentName, lesson_title: TYPING_LESSONS[lessonIdx].title,
        gross_wpm: gross, net_wpm: net, accuracy_pct: acc, passed
      }]);
    }
    if (passed) onPassExam(net, acc);
  }, [lessonIdx, onPassExam, studentName]);

  useEffect(() => {
    if (!started || finished || duration === 0) return;
    const t = setInterval(() => {
      setRemain((r) => {
        if (r <= 1) {
          clearInterval(t);
          finishExam(idx, errors, startTime);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished, duration, idx, errors, startTime, finishExam]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished) return;
      if (document.activeElement && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.key.length > 1 && e.key !== "Backspace") return;
      if (e.key === " ") e.preventDefault();
      const lk = e.key.toLowerCase();
      setPressedKey(lk);
      setTimeout(() => setPressedKey(null), 110);

      if (e.key === "Backspace") { setIdx((i) => Math.max(0, i - 1)); return; }

      let sTime = startTime;
      if (!started) { sTime = Date.now(); setStarted(true); setStartTime(sTime); }

      const expected = text[idx];
      const sk = expected.toLowerCase();
      if (e.key === expected) {
        playSFX("key");
        setKeyStats((prev) => ({ ...prev, [sk]: { hits: (prev[sk]?.hits || 0) + 1, misses: prev[sk]?.misses || 0 } }));
        const nextIdx = idx + 1;
        setIdx(nextIdx);
        if (nextIdx >= text.length) finishExam(nextIdx, errors, sTime);
      } else {
        playSFX("error");
        setErrors((er) => er + 1);
        setKeyStats((prev) => ({ ...prev, [sk]: { hits: prev[sk]?.hits || 0, misses: (prev[sk]?.misses || 0) + 1 } }));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [idx, errors, started, finished, startTime, text, finishExam]);

  const elapsed = started ? Math.max((Date.now() - startTime) / 60000, 1 / 60) : 0;
  const netWpm = elapsed > 0 ? Math.max(0, Math.round((idx / 5) / elapsed - (errors / Math.max(elapsed, 0.25)) * 0.4)) : 0;
  const acc = idx + errors > 0 ? ((idx / (idx + errors)) * 100).toFixed(1) : "100.0";
  const nextChar = text[idx] || "";
  const nextLower = nextChar.toLowerCase();
  const nextFinger = KB_ROWS.flat().find((k) => k.k.toLowerCase() === nextLower)?.f || "th";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div><div className="text-[11px] opacity-70 font-bold uppercase">Net Speed</div><div className="text-2xl font-extrabold" style={{ color: accent }}>{netWpm} WPM</div></div>
          <Gauge className="w-6 h-6 opacity-50" style={{ color: accent }} />
        </div>
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div><div className="text-[11px] opacity-70 font-bold uppercase">Accuracy</div><div className="text-2xl font-extrabold" style={{ color: accent }}>{acc}%</div></div>
          <Target className="w-6 h-6 opacity-50" style={{ color: accent }} />
        </div>
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div><div className="text-[11px] opacity-70 font-bold uppercase">Time Left</div><div className="text-2xl font-extrabold">{duration > 0 ? `${String(Math.floor(remain/60)).padStart(2,"0")}:${String(remain%60).padStart(2,"0")}` : "Practice"}</div></div>
          <Clock className="w-6 h-6 opacity-50" />
        </div>
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div><div className="text-[11px] opacity-70 font-bold uppercase">Errors (Pass &gt;=35 / &gt;=85%)</div><div className="text-2xl font-extrabold text-rose-500">{errors}</div></div>
          <AlertCircle className="w-6 h-6 text-rose-500 opacity-50" />
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-md space-y-4">
        <div className="flex flex-wrap justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <select value={lessonIdx} onChange={(e) => { setLessonIdx(Number(e.target.value)); reset(); }} className="p-2 rounded-xl border text-xs font-bold text-slate-900 bg-white">
              {TYPING_LESSONS.map((l, i) => <option key={i} value={i}>{l.title}</option>)}
            </select>
            <select value={duration} onChange={(e) => { const d = Number(e.target.value); setDuration(d); reset(d); }} className="p-2 rounded-xl border text-xs font-bold text-slate-900 bg-white">
              <option value={120}>Official Exam: 2 Minutes</option>
              <option value={60}>Quick Exam: 1 Minute</option>
              <option value={0}>Practice Mode (Untimed)</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={() => reset()} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold">
              <RotateCcw className="w-3.5 h-3.5" /> Restart
            </button>
            <button onClick={() => { playSFX("pass"); onPassExam(49, 96.4); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold">
              <Award className="w-3.5 h-3.5" /> Simulate Official Pass
            </button>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-lg leading-relaxed select-none">
          {text.split("").map((ch, i) => (
            <span key={i} style={i < idx ? { color: accent } : i === idx ? { background: `${accent}33`, borderBottom: `3px solid ${accent}` } : {}}>
              {ch}
            </span>
          ))}
        </div>

        <div className="text-xs font-bold opacity-80">
          Next Key: <span style={{ color: accent }}>&quot;{nextChar === " " ? "SPACE" : nextChar}&quot;</span> — Recommended Finger: <strong>{FINGER_NAMES[nextFinger]}</strong>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-md overflow-x-auto">
        {KB_ROWS.map((row, ri) => (
          <div key={ri} className="flex justify-center gap-1.5 mb-1.5">
            {row.map((k) => {
              const isTarget = k.k.toLowerCase() === nextLower;
              const isPressed = pressedKey === k.k.toLowerCase();
              return (
                <div
                  key={k.k}
                  className={`relative h-11 ${k.w || "w-11"} rounded-xl border border-slate-300/70 dark:border-slate-700 flex items-center justify-center text-xs font-extrabold transition-transform ${isPressed ? "translate-y-1 scale-95" : ""}`}
                  style={isTarget ? { background: accent, color: "#fff", boxShadow: `0 0 18px ${accent}`, borderColor: "transparent" } : {}}
                >
                  {k.l}
                  <span className="absolute bottom-1 left-2 right-2 h-0.5 rounded-full" style={{ background: FINGER_COLORS[k.f] }} />
                </div>
              );
            })}
          </div>
        ))}
        <div className="mt-3 pt-3 border-t border-slate-200/50 dark:border-slate-800 flex flex-wrap gap-1.5 items-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold opacity-75 mr-2">
            <Activity className="w-3.5 h-3.5" style={{ color: accent }} /> Weak-Key Heatmap:
          </span>
          {Object.entries(keyStats).length === 0 ? (
            <span className="text-xs opacity-60">Start typing to view per-key accuracy diagnostics.</span>
          ) : (
            Object.entries(keyStats).slice(0, 14).map(([ch, st]) => {
              const pct = Math.round((st.hits / (st.hits + st.misses)) * 100);
              return <span key={ch} className="px-2 py-0.5 rounded text-xs font-mono font-bold border" style={{ borderColor: pct < 85 ? "#ef4444" : accent, color: pct < 85 ? "#ef4444" : accent }}>{ch === " " ? "SPC" : ch.toUpperCase()}: {pct}%</span>;
            })
          )}
        </div>
      </div>
    </div>
  );
}
