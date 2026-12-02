"use client";
import React, { useEffect, useRef, useState } from "react";
import { Trophy, Flame, Heart, Play, RotateCcw } from "lucide-react";
import { playSFX } from "@/lib/sound";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const WORDS = ["knowledge","academy","success","typing","speed","accuracy","cloud","nextjs","digital","alghadeer","certificate","verified","emerald","developer","design","security","python","database","automation","freelance"];

export function WordRushGame({ studentName, batch, accent }: { studentName: string; batch: string; accent: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [lives, setLives] = useState(3);
  const [typed, setTyped] = useState("");
  const [board, setBoard] = useState<{ name: string; batch: string; score: number; combo: string }[]>([]);
  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) return;
    const loadScores = () => {
      supabase!.from("typing_game_scores").select("*").order("score", { ascending: false }).limit(10).then(({ data }) => {
        if (data) setBoard(data.map((r: { student_name: string; batch_code: string; score: number; max_combo: number }) => ({ name: r.student_name, batch: r.batch_code, score: r.score, combo: `${r.max_combo}x` })));
      });
    };
    loadScores();
    const ch = supabase.channel("game-scores-live").on("postgres_changes", { event: "INSERT", schema: "public", table: "typing_game_scores" }, loadScores).subscribe();
    return () => { supabase?.removeChannel(ch); };
  }, []);

  const stateRef = useRef({ running: false, score: 0, combo: 1, maxCombo: 1, lives: 3, typed: "", blocks: [] as { word: string; x: number; z: number; speed: number }[], tick: 0 });
  stateRef.current.typed = typed;

  const startGame = () => {
    stateRef.current = { running: true, score: 0, combo: 1, maxCombo: 1, lives: 3, typed: "", blocks: [{ word: WORDS[0], x: 0, z: 0.08, speed: 0.0034 }], tick: 0 };
    setRunning(true); setScore(0); setCombo(1); setLives(3); setTyped("");
    playSFX("combo");
  };

  const onInput = (val: string) => {
    setTyped(val);
    const st = stateRef.current;
    if (!st.running) return;
    const clean = val.trim().toLowerCase();
    const idx = st.blocks.findIndex((b) => b.word === clean);
    if (idx !== -1) {
      const blk = st.blocks[idx];
      st.blocks.splice(idx, 1);
      st.score += blk.word.length * 20 * st.combo;
      st.combo = Math.min(5, st.combo + 1);
      st.maxCombo = Math.max(st.maxCombo, st.combo);
      setScore(st.score); setCombo(st.combo); setTyped("");
      playSFX("combo");
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;

    const loop = () => {
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#051015"; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = `${accent}38`; ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(W/2 + i*48, 80); ctx.lineTo(W/2 + i*190, H); ctx.stroke(); }

      const st = stateRef.current;
      if (st.running) {
        st.tick++;
        if (st.tick >= 115) {
          st.tick = 0;
          st.blocks.push({ word: WORDS[Math.floor(Math.random() * WORDS.length)], x: (Math.random() - 0.5) * 0.7, z: 0.06, speed: 0.0032 });
        }
        for (let i = st.blocks.length - 1; i >= 0; i--) {
          const b = st.blocks[i];
          b.z += b.speed;
          if (b.z >= 1) {
            st.blocks.splice(i, 1);
            st.lives--; st.combo = 1;
            setLives(st.lives); setCombo(1);
            playSFX("error");
            if (st.lives <= 0) {
              st.running = false; setRunning(false);
              setBoard((prev) => [{ name: studentName, batch, score: st.score, combo: `${st.maxCombo}x` }, ...prev].sort((a, b) => b.score - a.score));
              if (supabase && isSupabaseConfigured) {
                supabase.from("typing_game_scores").insert([{ student_name: studentName, batch_code: batch, score: st.score, wpm: 45, max_combo: st.maxCombo }]);
              }
            }
            continue;
          }
          const scale = 0.55 + b.z * 0.8;
          const sx = W/2 + b.x * W * (0.35 + b.z * 0.55);
          const sy = 80 + b.z * (H - 165);
          const bw = (b.word.length * 16 + 44) * scale, bh = 42 * scale;
          ctx.save(); ctx.translate(sx, sy);
          ctx.fillStyle = `${accent}44`; ctx.strokeStyle = accent; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(-bw/2, -bh/2, bw, bh, 10); ctx.fill(); ctx.stroke();
          ctx.font = `800 ${Math.round(19 * scale)}px monospace`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillStyle = "#ffffff"; ctx.fillText(b.word.toUpperCase(), 0, 1);
          ctx.restore();
        }
      } else {
        ctx.fillStyle = "#ffffff"; ctx.font = "800 26px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("CRYSTAL WORD RUSH — 3D TYPING ARENA", W/2, H/2 - 10);
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [accent, batch, studentName]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-3 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800">
        <div className="flex flex-wrap gap-4 text-sm font-extrabold">
          <span className="inline-flex items-center gap-1.5"><Trophy className="w-4 h-4 text-amber-500" /> Score: {score}</span>
          <span className="inline-flex items-center gap-1.5"><Flame className="w-4 h-4 text-orange-500" /> Combo: {combo}x</span>
          <span className="inline-flex items-center gap-1.5 text-rose-500"><Heart className="w-4 h-4" /> Lives: {lives}</span>
        </div>
        <button onClick={startGame} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-extrabold" style={{ background: accent }}>
          {running ? <><RotateCcw className="w-3.5 h-3.5" /> Restart Game</> : <><Play className="w-3.5 h-3.5" /> Start 3D Word Rush</>}
        </button>
      </div>
      <div className="relative rounded-2xl overflow-hidden border border-slate-700">
        <canvas ref={canvasRef} width={1040} height={380} className="w-full h-[380px] block" />
        <input value={typed} onChange={(e) => onInput(e.target.value)} placeholder="Type glowing words here..." className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(420px,88%)] px-4 py-2.5 rounded-xl bg-slate-950/90 text-white border-2 font-mono font-bold text-center" style={{ borderColor: accent }} />
      </div>
      <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800">
        <h3 className="inline-flex items-center gap-2 font-extrabold text-sm mb-2"><Trophy className="w-4 h-4 text-amber-500" /> Live Batch Leaderboard</h3>
        {board.map((r, i) => <div key={i} className="flex justify-between text-xs py-1.5 border-b border-slate-200/40 dark:border-slate-800"><span>#{i+1} <strong>{r.name}</strong> ({r.batch})</span><span className="font-bold" style={{ color: accent }}>{r.score} pts • {r.combo}</span></div>)}
      </div>
    </div>
  );
}
