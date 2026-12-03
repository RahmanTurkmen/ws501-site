/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Cast, Gallery, Levels } from "./showcase";
import s from "./decouvrir.module.css";

export const metadata: Metadata = {
  title: "Découvrir le jeu",
  description: "OUT! : un jouet à remontoir traverse la maison avant l’aube. Grand écran, téléphone comme manette.",
  openGraph: { images: ["/img/jeu/banniere.webp"] },
};

const CONTROLS = [
  ["Bouger", "Un joystick sous le pouce gauche."],
  ["Sauter, grappiner, glisser", "Trois boutons sous le pouce droit."],
  ["Remonter la clé", "Fais glisser le pouce sur la manivelle. Ressort vide : Clic ralentit. Trop remonté : il se dérègle."],
];

export default function Discover() {
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <Link href="/decouvrir" className={s.brand}>OUT!</Link>
        <nav>
          <a href="#histoire">Histoire</a>
          <a href="#persos">Persos</a>
          <a href="#niveaux">Niveaux</a>
          <a href="#manette">Manette</a>
          <a href="#images">Images</a>
          <Link href="/questionnaire" className={s.cta}>Donner mon avis</Link>
        </nav>
      </header>

      <main>
        <section className={s.hero}>
          <img src="/img/jeu/banniere.webp" alt="Clic, Kwak et Banana Agent courent sur le parquet de la chambre" fetchPriority="high" />
          <div className={s.heroTitle}>
            <h1>OUT!</h1>
            <p>Rentre avant l’aube.</p>
          </div>
          <div className={s.heroFoot}>
            <p>Une course sur grand écran. Ton téléphone est la manette.</p>
            <div className={s.actions}>
              <a href="#histoire" className={s.cta}>Entrer dans la maison</a>
              <Link href="/questionnaire" className={s.link}>J’ai joué, je donne mon avis</Link>
            </div>
          </div>
        </section>

        <section id="histoire" className={s.scene}>
          <img src="/img/jeu/lune.webp" alt="Clic sur le bureau, face à la lune" loading="lazy" />
          <div>
            <h2>Ce soir, on trie la chambre</h2>
            <p>L’enfant qui aimait Clic a grandi et l’a laissé au fond du bac. Les parents préparent le carton des dons, et sa clé se met à tourner toute seule.</p>
            <p>Il doit traverser la maison et atteindre la fenêtre de la chambre avant le lever du jour.</p>
          </div>
        </section>

        <section className={`${s.scene} ${s.flip}`}>
          <img src="/img/jeu/poursuite.webp" alt="Deux yeux rouges derrière Clic et Kwak" loading="lazy" />
          <div>
            <h2>Derrière toi, ça se rapproche</h2>
            <p>Les lumières s’éteignent, les pas se font plus lourds, le ressort se vide. La lumière, le cadre et le son changent à mesure que l’urgence monte.</p>
            <ol className={s.stages}>
              <li>Calme</li><li>Accélération</li><li>Danger</li><li>Panique</li>
            </ol>
          </div>
        </section>

        <section id="persos" className={s.block}>
          <h2>Choisis ton jouet</h2>
          <Cast />
        </section>

        <section id="niveaux" className={s.block}>
          <h2>Quatre pièces à traverser</h2>
          <Levels />
        </section>

        <section id="manette" className={`${s.block} ${s.pad}`}>
          <div>
            <h2>Le téléphone est la manette</h2>
            <dl>
              {CONTROLS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
            </dl>
          </div>
          <div className={s.phone} aria-hidden="true">
            <i className={s.stick} />
            <i className={s.crank} />
            <i className={s.keys}><b>Saut</b><b>Grappin</b><b>Glisse</b></i>
          </div>
        </section>

        <section id="images" className={s.block}>
          <h2>Dans la chambre</h2>
          <Gallery />
        </section>

        <section className={s.end}>
          <img src="/img/jeu/panique.webp" alt="" loading="lazy" />
          <div>
            <h2>Tu as joué ?</h2>
            <p>Dis-nous ce qui t’a fait paniquer. Environ 3 minutes, anonyme, sans compte.</p>
            <div className={s.actions}>
              <Link href="/questionnaire" className={s.cta}>Donner mon avis</Link>
              <Link href="/avis" className={s.link}>Lire les avis</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>OUT!</span>
        <Link href="/">Version colorée du site</Link>
      </footer>
    </div>
  );
}
