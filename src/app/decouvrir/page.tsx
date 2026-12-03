/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { CharacterViewer } from "@/components/character-viewer";
import s from "./decouvrir.module.css";

export const metadata: Metadata = {
  title: "Découvrir le jeu",
  description: "OUT! : un jouet à remontoir traverse la maison avant l’aube. Grand écran, téléphone comme manette.",
};

const A = (clip: string, label: string) => ({ clip, label });
const BASE = [A("Idle", "Repos"), A("NormalRun", "Course"), A("Jump", "Saut")];
const CHARACTERS = [
  ["clic", "Clic", "Nerveux, insolent, mystérieux"],
  ["kwak", "Kwak", "Canard en rollers, frimeur"],
  ["cosmo", "Cosmo", "Astronaute, trop sûr de lui"],
  ["banana-agent", "Banana Agent", "Banane en costume, lunettes noires"],
];

const CONTROLS = [
  ["Bouger", "Un joystick sous le pouce gauche."],
  ["Sauter, grappiner, glisser", "Trois boutons sous le pouce droit."],
  ["Remonter la clé", "Tu fais tourner la manivelle avec le pouce. Ressort vide : Clic ralentit. Trop remonté : il se dérègle."],
];

const LEVELS = [
  ["Le bac à jouets", "Tutoriel, lampe chaude et LED"],
  ["Le couloir", "Lune bleue, les lumières s’éteignent"],
  ["La cuisine", "L’aspirateur-robot rôde"],
  ["Le jardin", "Aube rose et or, panique maximale"],
];

const SHOTS = [
  ["lune", "Une halte sur le bureau, face à la fenêtre"],
  ["porte", "Le couloir, Banana Agent devant"],
  ["poursuite", "Deux yeux rouges dans le noir"],
  ["sous_le_lit", "Sous le lit"],
  ["course", "Clic sur le parquet"],
  ["grande_chambre", "La chambre vue d’en bas"],
];

export default function Discover() {
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <Link href="/decouvrir" className={s.brand}>OUT!</Link>
        <nav>
          <a href="#histoire">Histoire</a>
          <a href="#manette">Manette</a>
          <a href="#persos">Persos</a>
          <a href="#images">Images</a>
          <Link href="/questionnaire" className={s.cta}>Donner mon avis</Link>
        </nav>
      </header>

      <main>
        <section className={s.hero}>
                    <div className={s.wrap}>
            <h1>Rentrer avant l’aube</h1>
            <p>Un jouet à remontoir se réveille un soir de grand tri. Il traverse la maison avant que son ressort s’arrête.</p>
            <div className={s.actions}>
              <a href="#histoire" className={s.cta}>Voir le jeu</a>
              <Link href="/questionnaire" className={s.link}>J’ai joué, je donne mon avis</Link>
            </div>
          </div>
          <img className={s.still} src="/img/jeu/banniere.webp" alt="Clic, Kwak et Banana Agent courent sur le parquet de la chambre" fetchPriority="high" />
        </section>

        <dl className={`${s.wrap} ${s.facts}`}>
          <div><dt>Genre</dt><dd>Course</dd></div>
          <div><dt>Écran</dt><dd>TV ou grand écran</dd></div>
          <div><dt>Manette</dt><dd>Ton téléphone</dd></div>
          <div><dt>Niveaux</dt><dd>4 pièces</dd></div>
        </dl>

        <section id="histoire" className={`${s.wrap} ${s.split}`}>
          <div>
            <h2>L’histoire</h2>
            <p>L’enfant qui aimait Clic a grandi et l’a laissé au fond du bac. Ce soir, les parents trient la chambre, et sa clé se met à tourner toute seule.</p>
            <p>Derrière lui, les lumières s’éteignent et les pas se rapprochent. Il doit atteindre la fenêtre de la chambre avant le lever du jour, sinon c’est le carton des dons.</p>
          </div>
          <img src="/img/jeu/lune.webp" alt="Clic sur le bureau, face à la lune" loading="lazy" />
        </section>

        <section id="manette" className={s.wrap}>
          <h2>Le téléphone est la manette</h2>
          <div className={s.three}>
            {CONTROLS.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </section>

        <section className={s.wrap}>
          <h2>Quatre pièces à traverser</h2>
          <ol className={s.levels}>
            {LEVELS.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ol>
        </section>

        <section id="persos" className={s.wrap}>
          <h2>Les personnages</h2>
          <div className={s.cast}>
            {CHARACTERS.map(([id, name, text]) => (
              <div key={id}>
                <CharacterViewer src={`/models/${id}.glb`} name={name} anims={BASE} rim="#e9b872" />
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="images" className={s.wrap}>
          <h2>Dans la chambre</h2>
          <div className={s.gallery}>
            {SHOTS.map(([id, alt]) => (
              <figure key={id}>
                <img src={`/img/jeu/${id}.webp`} alt={alt} loading="lazy" />
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={`${s.wrap} ${s.end}`}>
          <h2>Tu as joué ?</h2>
          <p>Environ 3 minutes, anonyme, sans compte.</p>
          <div className={s.actions}>
            <Link href="/questionnaire" className={s.cta}>Donner mon avis</Link>
            <Link href="/avis" className={s.link}>Lire les avis</Link>
          </div>
        </section>
      </main>

      <footer className={`${s.wrap} ${s.footer}`}>
        <span>OUT!</span>
        <Link href="/">Version colorée du site</Link>
      </footer>
    </div>
  );
}
