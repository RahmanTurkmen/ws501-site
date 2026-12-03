"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { CharacterViewer } from "@/components/character-viewer";
import s from "./decouvrir.module.css";

const A = (clip: string, label: string) => ({ clip, label });
const IDLE = A("Idle", "Repos"), RUN = A("NormalRun", "Course"), JUMP = A("Jump", "Saut");
const SLIDE = A("Slide", "Glisse"), GRAB = A("Grapple", "Grappin"), FEAR = A("PanickedLookBack", "Panique");

const CAST = [
  { id: "clic", name: "Clic", text: "Nerveux, insolent, mystérieux. Oublié au fond du bac, il se réveille quand sa clé se met à tourner.", anims: [IDLE, RUN, JUMP, SLIDE, FEAR] },
  { id: "kwak", name: "Kwak", text: "Canard en rollers, frimeur.", anims: [IDLE, RUN, JUMP, GRAB, A("Cry", "Pleurs")] },
  { id: "cosmo", name: "Cosmo", text: "Astronaute, trop sûr de lui.", anims: [IDLE, RUN, JUMP, GRAB, FEAR] },
  { id: "banana-agent", name: "Banana Agent", text: "Banane en costume, nœud papillon et lunettes noires.", anims: [IDLE, RUN, JUMP, SLIDE, FEAR] },
];

export function Cast() {
  const [i, setI] = useState(0);
  const c = CAST[i];
  return (
    <div className={s.cast}>
      <div className={s.stage}>
        <CharacterViewer key={c.id} src={`/models/${c.id}.glb`} name={c.name} anims={c.anims} rim="#9b7bff" />
      </div>
      <div className={s.sheet}>
        <h3>{c.name}</h3>
        <p>{c.text}</p>
        <div className={s.roster} role="group" aria-label="Choisir un personnage">
          {CAST.map((p, n) => (
            <button key={p.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{p.name}</button>
          ))}
        </div>
        <p className={s.hint}>Fais-le tourner avec la souris ou le doigt.</p>
      </div>
    </div>
  );
}

const LEVELS = [
  ["bac", "Le bac à jouets", "Le tutoriel. Lampe chaude et LED : tu apprends à courir, sauter et remonter la clé."],
  ["couloir", "Le couloir", "Lune bleue. Les lumières s’éteignent derrière toi."],
  ["cuisine", "La cuisine", "L’aspirateur-robot rôde entre les pieds de chaise."],
  ["jardin", "Le jardin", "Aube rose et or. Panique maximale, le jour se lève."],
];

export function Levels() {
  const [i, setI] = useState(0);
  const [id, name, text] = LEVELS[i];
  return (
    <div>
      <figure className={s.level}>
        <img key={id} src={`/img/niveau-${id}.webp`} alt={name} />
        <figcaption><strong>{name}</strong>{text}</figcaption>
      </figure>
      <div className={s.track} role="group" aria-label="Choisir un niveau">
        {LEVELS.map(([key, label], n) => (
          <button key={key} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
            <span>Niveau {n + 1}</span>{label}
          </button>
        ))}
      </div>
    </div>
  );
}

const SHOTS = [
  ["grande_chambre", "La chambre vue d’en bas"],
  ["lune", "Une halte face à la fenêtre"],
  ["porte", "Le couloir, Banana Agent devant"],
  ["poursuite", "Deux yeux rouges dans le noir"],
  ["sous_le_lit", "Sous le lit"],
  ["course", "Clic sur le parquet"],
  ["duo", "Le trio"],
  ["ombres", "Vue de haut"],
];

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [id, alt] = SHOTS[i];
  const move = (d: number) => setI((n) => (n + d + SHOTS.length) % SHOTS.length);
  return (
    <>
      <div className={s.reel}>
        {SHOTS.map(([key, label], n) => (
          <button key={key} type="button" onClick={() => { setI(n); dialog.current?.showModal(); }}>
            <img src={`/img/jeu/${key}.webp`} alt={label} loading="lazy" />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className={s.viewerBox} aria-label="Image en grand"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}>
        <img src={`/img/jeu/${id}.webp`} alt={alt} loading="lazy" />
        <div>
          <button type="button" onClick={() => move(-1)}>Précédente</button>
          <span>{alt}</span>
          <button type="button" onClick={() => move(1)}>Suivante</button>
          <button type="button" onClick={() => dialog.current?.close()}>Fermer</button>
        </div>
      </dialog>
    </>
  );
}
