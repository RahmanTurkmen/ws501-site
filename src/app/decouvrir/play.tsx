"use client";

import { useEffect, useRef, useState } from "react";
import { CharacterViewer } from "@/components/character-viewer";
import s from "./play.module.css";

const GOAL = 120; // mètres jusqu'à la fenêtre
const DAWN = 40; // secondes avant le lever du jour
const RUN = [{ clip: "NormalRun", label: "Course" }];
const CLIPS = { jump: "Jump", slide: "Slide" } as const;
type Move = keyof typeof CLIPS;
type Phase = "ready" | "run" | "won" | "lost";

/** Mini-démo de la mécanique du jeu : remonter la clé, sauter, glisser, arriver avant l'aube. */
export function Play() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [move, setMove] = useState<Move | null>(null);
  const [hud, setHud] = useState({ spring: 70, dist: 0, left: DAWN, hit: false });
  const speed = useRef(0);
  const game = useRef({ spring: 70, dist: 0, time: 0, ob: 110, kind: "jump" as Move, move: null as Move | null, until: 0, hit: 0 });
  const obstacle = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const dragY = useRef<number | null>(null);

  const wind = (amount: number) => { game.current.spring = Math.min(125, game.current.spring + amount); };
  const act = (m: Move) => {
    const g = game.current;
    if (phase !== "run" || g.move) return;
    g.move = m;
    g.until = g.time + 0.9;
    setMove(m);
  };
  const start = () => {
    Object.assign(game.current, { spring: 70, dist: 0, time: 0, ob: 110, kind: "jump", move: null, until: 0, hit: 0 });
    setMove(null);
    setPhase("run");
  };

  useEffect(() => {
    if (phase !== "run") { speed.current = phase === "ready" ? 0.35 : 0; return; }
    let raf = 0, last = performance.now(), shown = 0, offset = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const g = game.current;
      g.time += dt;
      g.spring = Math.max(0, g.spring - 10 * dt);
      // Ressort vide : très lent. Surcharge : le jouet se dérègle.
      const pace = g.spring < 12 ? 0.25 : g.spring > 100 ? 0.55 + Math.random() * 0.5 : 1;
      const factor = g.time < g.hit ? 0.3 : pace;
      speed.current = factor;
      g.dist += 4.2 * factor * dt;
      offset += 340 * factor * dt;
      const before = g.ob;
      g.ob -= 36 * factor * dt;
      if (before > 24 && g.ob <= 24 && g.move !== g.kind) g.hit = g.time + 1.1;
      if (g.ob < -12) { g.ob = 105 + Math.random() * 40; g.kind = Math.random() < 0.5 ? "jump" : "slide"; }
      if (g.move && g.time > g.until) { g.move = null; setMove(null); }

      world.current?.style.setProperty("--scroll", `${-offset}px`);
      if (obstacle.current) {
        obstacle.current.style.left = `${g.ob}%`;
        obstacle.current.dataset.kind = g.kind;
      }
      if (now - shown > 90) {
        shown = now;
        setHud({ spring: g.spring, dist: g.dist, left: Math.max(0, DAWN - g.time), hit: g.time < g.hit });
      }
      if (g.dist >= GOAL) return setPhase("won");
      if (g.time >= DAWN) return setPhase("lost");
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const state = hud.spring < 12 ? "Vide : très lent" : hud.spring > 100 ? "Surcharge : déréglé" : "OK";
  const dawn = 1 - hud.left / DAWN;

  return (
    <div className={s.game} tabIndex={0} role="application" aria-label="Mini-jeu : flèche haut pour sauter, flèche bas pour glisser, R pour remonter la clé"
      onKeyDown={(e) => {
        if (phase !== "run") return;
        if (e.key === "ArrowUp" || e.key === " ") act("jump");
        else if (e.key === "ArrowDown") act("slide");
        else if (e.key.toLowerCase() === "r") wind(14);
        else return;
        e.preventDefault();
      }}>
      <div ref={world} className={s.world} data-hit={hud.hit} data-over={hud.spring > 100}>
        <div className={s.dawn} style={{ opacity: dawn }} />
        <div className={s.floor} />
        <div ref={obstacle} className={s.obstacle} data-kind="jump" />
        <div className={s.hero} data-move={move ?? ""}>
          <CharacterViewer src="/models/clic.glb" name="Clic" anims={RUN} clip={move ? CLIPS[move] : "NormalRun"} speed={speed} side rim="#f0b866" />
        </div>

        <div className={s.hud}>
          <span><b>{Math.min(GOAL, Math.round(hud.dist))}</b> / {GOAL} m</span>
          <span>Aube dans <b>{Math.ceil(hud.left)}</b> s</span>
        </div>

        {phase !== "run" && (
          <div className={s.overlay} role="status">
            <strong>{phase === "ready" ? "Rejoins la fenêtre avant l’aube" : phase === "won" ? "Clic est rentré !" : "Le jour s’est levé"}</strong>
            <p>{phase === "ready" ? "Remonte la clé sans la forcer. Saute les cubes, glisse sous les règles." : phase === "won" ? `Il restait ${Math.ceil(hud.left)} s.` : `Clic s’est arrêté à ${Math.round(hud.dist)} m.`}</p>
            <button type="button" onClick={(e) => { start(); (e.currentTarget.closest("[role=application]") as HTMLElement).focus(); }}>
              {phase === "ready" ? "Jouer" : "Rejouer"}
            </button>
          </div>
        )}
      </div>

      <div className={s.pad}>
        <div className={s.crank}
          onPointerDown={(e) => { dragY.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => {
            if (dragY.current === null) return;
            const d = e.clientY - dragY.current;
            dragY.current = e.clientY;
            if (d > 0 && phase === "run") wind(d * 0.22);
          }}
          onPointerUp={() => { dragY.current = null; }}>
          <i style={{ rotate: `${hud.spring * 6}deg` }} aria-hidden="true" />
          <span>Glisse vers le bas pour remonter</span>
        </div>
        <div className={s.gauge} data-level={hud.spring < 12 ? "low" : hud.spring > 100 ? "over" : "ok"}>
          <div><span style={{ width: `${Math.min(100, (hud.spring / 125) * 100)}%` }} /></div>
          <p>Ressort : {state}</p>
        </div>
        <div className={s.keys}>
          <button type="button" onClick={() => act("jump")} disabled={phase !== "run"}>Sauter</button>
          <button type="button" onClick={() => act("slide")} disabled={phase !== "run"}>Glisser</button>
          <button type="button" onClick={() => wind(14)} disabled={phase !== "run"}>Remonter</button>
        </div>
      </div>
      <p className={s.note}>Clavier : ↑ sauter, ↓ glisser, R remonter. C’est une démo de la mécanique, pas le jeu complet.</p>
    </div>
  );
}
