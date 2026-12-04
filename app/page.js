'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const TRACK_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

const META = [
  ['Release date', '12 Dec 2026'],
  ['Genre', 'Hinglish lo-fi ballad'],
  ['Label', 'The Moon Devs Studio'],
  ['Format', 'Digital single'],
];

const LISTEN = [
  ['Spotify', 'Stream the single'],
  ['YouTube', 'Watch the visualiser'],
  ['Apple Music', 'Stream in lossless'],
];

const CREDITS = [
  ['Written by', 'Aarav Mehta & Sana Qureshi'],
  ['Composed by', 'Aarav Mehta'],
  ['Produced by', 'Rohan Verma'],
  ['Vocals', 'Aarav Mehta'],
  ['Mixed & mastered by', 'Kabir Shah'],
  ['Artwork by', 'Ishita Rao'],
];

function Marquee({ dark = false }) {
  const phrase = 'MONSOON GOODBYE • OUT NOW • NEW SINGLE • ';
  const run = phrase.repeat(6);
  return (
    <div className={`overflow-hidden py-2 ${dark ? 'bg-ink' : 'bg-poster'}`} aria-hidden="true">
      <div className="marquee-track flex w-max whitespace-nowrap">
        <span className="pr-2 font-display text-sm tracking-[0.15em] text-paper sm:text-base">{run}</span>
        <span className="pr-2 font-display text-sm tracking-[0.15em] text-paper sm:text-base">{run}</span>
      </div>
    </div>
  );
}

function fmt(sec) {
  if (!isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function OutNowStamp() {
  return (
    <div className="absolute -bottom-8 -left-8 hidden h-28 w-28 sm:block lg:-left-10 lg:h-32 lg:w-32">
      <div className="relative h-full w-full rounded-full bg-poster">
        <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
          <defs>
            <path id="stamp-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
          </defs>
          <text className="fill-paper text-[10px] font-bold uppercase" style={{ letterSpacing: '0.22em' }}>
            <textPath href="#stamp-circle">Out now • Out now • Out now •</textPath>
          </text>
        </svg>
        <svg viewBox="0 0 24 24" className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 fill-paper">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </div>
  );
}

export default function ReleasePage() {
  const rootRef = useRef(null);
  const audioRef = useRef(null);
  const barRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Hero entrance — title lines rise, cover slides in, meta rows stagger.
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-kicker', { y: 24, opacity: 0, duration: 0.5 })
        .from('.hero-line', { y: 90, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.2')
        .from('.hero-artist', { y: 24, opacity: 0, duration: 0.5 }, '-=0.4')
        .from('.hero-meta-row', { y: 16, opacity: 0, duration: 0.4, stagger: 0.07 }, '-=0.25')
        .from('.hero-cover', { x: 70, opacity: 0, rotate: 5, duration: 0.9 }, 0.25);

      // Scroll reveals for every section block.
      gsap.utils.toArray('.st-reveal').forEach((el) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        });
      });

      // Credit rows cascade in as the index scrolls into view.
      gsap.from('.credit-row', {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.credits-list', start: 'top 82%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  }

  function onSeek(e) {
    const audio = audioRef.current;
    const bar = barRef.current;
    if (!audio || !bar || !duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = ratio * duration;
  }

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip">
      {/* Top meta strip */}
      <header className="flex items-baseline justify-between gap-3 px-5 pt-4 text-[11px] font-bold uppercase tracking-[0.18em] sm:px-10">
        <span>The Moon Devs Studio</span>
        <span className="hidden sm:inline">Release Nº 001 — Single</span>
        <span>Mumbai, IN</span>
      </header>

      <div className="mt-4">
        <Marquee />
      </div>

      <main className="px-5 sm:px-10">
        {/* HERO */}
        <section className="grid gap-10 pb-14 pt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:pt-14">
          <div>
            <p className="hero-kicker text-xs font-bold uppercase tracking-[0.22em] text-poster">
              New single — Hinglish lo-fi ballad
            </p>
            <h1 className="mt-4 font-display uppercase leading-[0.85]">
              <span className="hero-line block text-[19vw] sm:text-[15vw] lg:text-[8.5rem] xl:text-[10rem]">Monsoon</span>
              <span className="hero-line block text-[19vw] text-poster sm:text-[15vw] lg:text-[8.5rem] xl:text-[10rem]">Goodbye</span>
            </h1>
            <p className="hero-artist mt-6 text-2xl font-bold uppercase tracking-[0.08em] sm:text-3xl">
              Aarav Mehta
            </p>

            <dl className="mt-10 border-t-2 border-ink">
              {META.map(([k, v]) => (
                <div
                  key={k}
                  className="hero-meta-row flex items-baseline justify-between gap-4 border-b border-ink/50 py-2.5"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/60">{k}</dt>
                  <dd className="text-right text-sm font-bold sm:text-base">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative self-start lg:mt-16">
            <div className="hero-cover relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cover.jpg"
                alt="Monsoon Goodbye cover art — a rainy Marine Drive seafront, two people walking apart under one red umbrella"
                className="aspect-square w-full border-2 border-ink object-cover shadow-[10px_10px_0_#141414]"
              />
              <OutNowStamp />
            </div>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
              Cover — Marine Drive, first rain. Artwork by Ishita Rao.
            </p>
          </div>
        </section>

        {/* PLAYER */}
        <section className="st-reveal bg-ink px-5 py-6 text-paper sm:px-8 sm:py-8">
          <audio
            ref={audioRef}
            src={TRACK_URL}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          />
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pause the track' : 'Play the track'}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-poster transition hover:scale-105"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" className="h-7 w-7 fill-paper"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-paper"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="truncate text-lg font-bold uppercase tracking-[0.06em]">
                  Monsoon Goodbye <span className="ml-2 text-sm font-bold normal-case tracking-normal text-paper/60">Aarav Mehta</span>
                </p>
                <p className="text-sm font-bold tabular-nums text-paper/80">
                  {fmt(current)} <span className="text-paper/40">/ {fmt(duration)}</span>
                </p>
              </div>
              <div
                ref={barRef}
                onClick={onSeek}
                className="group relative mt-3 h-4 cursor-pointer"
                role="slider"
                aria-label="Seek"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(current)}
              >
                <div className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 bg-paper/25" />
                <div
                  className="absolute left-0 top-1/2 h-[6px] -translate-y-1/2 bg-poster"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper opacity-0 transition group-hover:opacity-100"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>

            <div className={`flex h-10 items-end gap-[3px] ${playing ? '' : 'eq-paused'}`} aria-hidden="true">
              {[0.9, 0.5, 1.1, 0.7, 1.3, 0.6, 1.0].map((d, i) => (
                <span
                  key={i}
                  className="eq-bar w-[4px] bg-poster"
                  style={{ height: '100%', animationDuration: `${d}s`, animationDelay: `${i * 0.09}s` }}
                />
              ))}
            </div>
          </div>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-paper/45">
            Preview player — demo audio. Full track on the streaming links below.
          </p>
        </section>

        {/* LISTEN */}
        <section className="st-reveal mt-16">
          <div className="flex items-baseline justify-between gap-3 border-t-[3px] border-ink pt-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em]">Listen — everywhere</h2>
            <span className="text-sm font-bold uppercase tracking-[0.2em]">03 Platforms</span>
          </div>
          <div className="mt-4 border-t border-ink/60">
            {LISTEN.map(([name, note], i) => (
              <a
                key={name}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="group flex items-center gap-4 border-b border-ink/60 py-4 transition-colors hover:bg-ink hover:text-paper sm:gap-6 sm:py-5"
              >
                <span className="w-12 shrink-0 pl-1 font-display text-4xl leading-[0.85] text-poster sm:w-16 sm:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">
                  <span className="block text-xl font-bold uppercase tracking-[0.04em] sm:text-3xl">{name}</span>
                  <span className="mt-0.5 block text-xs text-ink/55 group-hover:text-paper/60 sm:text-sm">{note} — demo link</span>
                </span>
                <span className="pr-2 font-display text-3xl text-poster transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:text-4xl">↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* STORY */}
        <section className="st-reveal mt-16 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="border-t-[3px] border-ink pt-3 text-sm font-bold uppercase tracking-[0.2em]">
            The story
          </h2>
          <div>
            <p className="font-display text-3xl uppercase leading-tight text-poster sm:text-4xl">
              “The goodbye that never really gets said.”
            </p>
            <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-ink/85 sm:text-base">
              Monsoon Goodbye is a lo-fi breakup ballad recorded during the Mumbai monsoon. It is built
              from the sounds of the city — local trains, wet streets, chai stalls at midnight — layered
              under a single acoustic guitar and a voice that never quite raises itself.
            </p>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-ink/85 sm:text-base">
              The song follows two people walking in opposite directions under the same sky, one red
              umbrella between them. It is not about the day they parted — it is about every rainy day
              after, when the city itself starts to sound like the person who left.
            </p>
          </div>
        </section>

        {/* CREDITS */}
        <section className="st-reveal mt-16">
          <div className="flex items-baseline justify-between gap-3 border-t-[3px] border-ink pt-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em]">Credits — full index</h2>
            <span className="text-sm font-bold uppercase tracking-[0.2em]">06 Roles</span>
          </div>
          <ol className="credits-list mt-2">
            {CREDITS.map(([role, names], i) => (
              <li
                key={role}
                className="credit-row flex items-baseline gap-4 border-b border-ink/60 py-3.5 sm:gap-6"
              >
                <span className="w-10 shrink-0 font-display text-3xl leading-[0.85] text-poster sm:w-14 sm:text-4xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="w-40 shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/60 sm:w-52 sm:text-xs">
                  {role}
                </span>
                <span className="flex-1 text-base font-bold sm:text-lg">{names}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-16">
          <Marquee dark />
        </div>

        <footer className="flex flex-col gap-1 py-4 text-[11px] font-bold uppercase tracking-[0.15em] sm:flex-row sm:items-baseline sm:justify-between">
          <span>© 2026 The Moon Devs Studio</span>
          <span>Monsoon Goodbye — Out now</span>
          <span>Release Nº 001</span>
        </footer>
      </main>
    </div>
  );
}
