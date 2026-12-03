/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "./play";
import { Cast, Gallery, Levels } from "./showcase";
import s from "./decouvrir.module.css";

export const metadata: Metadata = {
  title: "Découvrir le jeu",
  description: "OUT! : un jouet à remontoir traverse la maison avant l’aube. Grand écran, téléphone comme manette.",
  openGraph: { images: ["/img/jeu/banniere.webp"] },
};

export default function Discover() {
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <Link href="/decouvrir" className={s.brand}>OUT!</Link>
        <nav>
          <a href="#jouer">Jouer</a>
          <a href="#histoire">Histoire</a>
          <a href="#persos">Persos</a>
          <a href="#niveaux">Niveaux</a>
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
              <a href="#jouer" className={s.cta}>Remonte Clic et joue</a>
              <Link href="/questionnaire" className={s.link}>J’ai joué, je donne mon avis</Link>
            </div>
          </div>
        </section>

        <section id="jouer" className={s.block}>
          <h2>Essaie la manivelle</h2>
          <p>Dans le jeu, ton téléphone est la manette. Ici, la souris ou le doigt suffisent.</p>
          <Play />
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
