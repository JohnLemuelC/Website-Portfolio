"use client";

import { useEffect, useRef, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export type ScriptLine = { t: number; who: "agent" | "caller"; text: string };


const fmt = (s: number) => {
  const total = Math.max(0, Math.floor(s));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

export type VoiceSampleProps = {
  /** path under /public, e.g. "/audio/evergreen-sample-call.mp3" */
  src: string;
  transcript: ScriptLine[];
  /** normalised 0..1 waveform buckets */
  peaks: number[];
  tag: string;
  meta: string;
  caption: string;
  disclaimer?: string;
  /** label for the non-agent speaker */
  callerLabel?: string;
};

export default function VoiceSample({
  src,
  transcript,
  peaks,
  tag,
  meta,
  caption,
  disclaimer,
  callerLabel = "Caller",
}: VoiceSampleProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  // 0 until the file reports its real length, so the readout never invents one
  const [duration, setDuration] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setTime(0);
      audio.currentTime = 0;
    };
    // the browser can have the metadata before this effect runs, in which case
    // loadedmetadata has already fired and the readout would sit on --:--
    if (audio.readyState >= 1) onMeta();
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, [src]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  const seek = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = Math.min(Math.max(0, seconds), duration);
    audio.currentTime = next;
    setTime(next);
  };

  const ratio = duration ? time / duration : 0;
  const active = transcript.reduce((acc, line, i) => (time >= line.t ? i : acc), -1);

  return (
    <div className="vs">
      <div className="vs-head">
        <span className="vs-tag">{tag}</span>
        <span className="vs-meta">{meta}</span>
      </div>

      <div className="vs-player">
        <button className="vs-play" onClick={toggle} aria-label={playing ? "Pause sample call" : "Play sample call"}>
          {playing ? (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
              <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          )}
        </button>

        <div
          className="vs-wave"
          role="slider"
          tabIndex={0}
          aria-label="Seek through the call"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            seek(((e.clientX - r.left) / r.width) * duration);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") seek(time + 5);
            else if (e.key === "ArrowLeft") seek(time - 5);
            else if (e.key === " " || e.key === "Enter") toggle();
            else return;
            e.preventDefault();
          }}
        >
          {peaks.map((p, i) => (
            <span key={i} className={`vs-bar${i / peaks.length <= ratio ? " on" : ""}`} style={{ height: `${Math.round(p * 100)}%` }} />
          ))}
        </div>

        <span className="vs-time">
          {fmt(time)} <span>/ {duration ? fmt(duration) : "--:--"}</span>
        </span>
      </div>

      <p className="vs-caption">{caption}</p>
      {disclaimer && <p className="vs-disclaimer">{disclaimer}</p>}

      <button className="vs-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {open ? "Hide transcript" : "Show transcript"}
      </button>

      {open && (
        <ol className="vs-script">
          {transcript.map((line, i) => (
            <li key={line.t} className={`${line.who === "agent" ? "agent" : "seller"}${i === active ? " active" : ""}`}>
              <button onClick={() => seek(line.t)} aria-label={`Play from ${fmt(line.t)}`}>
                <span className="vs-who">{line.who === "agent" ? "AI" : callerLabel}</span>
                <span>{line.text}</span>
              </button>
            </li>
          ))}
        </ol>
      )}

      <audio ref={audioRef} src={`${BASE}${src}`} preload="metadata" />
    </div>
  );
}
