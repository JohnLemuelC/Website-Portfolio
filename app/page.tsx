"use client";

import { useState } from "react";
import Marquee from "@/components/Marquee";
import GlobeStack from "@/components/GlobeStack";
import FlowCanvas from "@/components/FlowCanvas";
import FlowCards from "@/components/FlowCards";
import ContactForm from "@/components/ContactForm";
import CaseSheet from "@/components/CaseSheet";
import Reveal from "@/components/Reveal";
import VoiceSample from "@/components/VoiceSample";
import { EVERGREEN_URGENT_CALL } from "@/app/work/evergreenCalls";
import { CASE_STUDIES } from "@/app/work/casestudies";
import { projectSections } from "@/app/work/data";
import { BUILD, ABOUT, STACK, DELIVER } from "./content";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

const PROJECT_COUNT = projectSections.reduce((n, s) => n + s.projects.length, 0);
const WHATSAPP = "https://wa.me/639761172117";

/**
 * One build gets the top slot with its walkthrough playing in place, because a
 * recording of the thing running argues better than a screenshot of it. It is
 * pulled out of the Selected work list below so it is not listed twice.
 */
const FEATURED_KEY = "Evergreen Backup Receptionist";
const FEATURED_INDEX = CASE_STUDIES.findIndex((c) => c.key === FEATURED_KEY);
const FEATURED = FEATURED_INDEX >= 0 ? CASE_STUDIES[FEATURED_INDEX] : null;
const REST = CASE_STUDIES.map((c, i) => ({ c, i })).filter(({ c }) => c.key !== FEATURED_KEY);

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "CV", href: `${BASE}/cv.html` },
  { label: "Contact", href: "#contact" },
];

const FACT_ART: Record<string, React.ReactNode> = {
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18Z" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.8M18 20a5 5 0 0 0-2-4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
};

const SVC_ART: Record<string, React.ReactNode> = {
  agents: (
    <>
      <path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5l2.6-1.5M17.2 9l2.6-1.5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  software: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 18v3M7 9l2.5 2.5L7 14" />
    </>
  ),
  integrations: (
    <>
      <path d="M9 7V4M15 7V4M7 7h10v6a5 5 0 0 1-10 0z" />
      <path d="M12 18v3" />
    </>
  ),
  data: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
};

const TOOLS = [
  "anthropic", "openai", "modelcontextprotocol", "n8n", "make", "zapier", "googleappsscript",
  "python", "typescript", "react", "nextdotjs", "trpc", "railway", "supabase",
  "postgresql", "mysql", "googlebigquery", "googlesheets", "wordpress", "canva",
  "googleads", "googleanalytics", "meta", "linkedin", "zoho", "slack",
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export default function Home() {
  const [study, setStudy] = useState<number | null>(null);

  return (
    <div className="alt">
      <header className="alt-nav">
        {NAV.map((n) => (
          <a key={n.label} href={n.href} {...(n.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener" })}>
            {n.label}
          </a>
        ))}
      </header>

      {/* HERO */}
      <section className="alt-hero">
        <p className="alt-lede">
          Most of the work draining your team <em>can run itself.</em>
        </p>

        <FlowCanvas />

        <FlowCards compact />

        <div className="alt-hero-foot">
          <div className="alt-ident">
            <img
              className="alt-avatar"
              src={`${BASE}/images/headshot/john-cutout.webp`}
              alt="John Lemuel Culinares"
            />
            <div>
              <h1 className="alt-wordmark">John Culinares</h1>
              <p className="alt-tagline">AI automation specialist · Philippines</p>
            </div>
          </div>
          <div className="alt-ident-end">
            <span className="alt-status">
              <i aria-hidden="true" />
              Open to new projects
            </span>
            <a className="alt-pill" href="#contact">
              Contact me <Arrow />
            </a>
          </div>
        </div>
      </section>

      <Marquee />

      {/* THE GLOBE, kept from the main site */}
      <section className="alt-globe">
        <p className="alt-globe-kicker">The stack, as one thing</p>
        <GlobeStack />
      </section>

      {/* ABOUT */}
      <section id="about" className="alt-sec alt-about">
        <div className="alt-about-stage">
          {ABOUT.map((a, i) => (
            <Reveal key={a.k} delay={i * 100}>
              <div className={`alt-fact alt-fact-${i + 1}`}>
                <span className="alt-fact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {FACT_ART[a.art]}
                  </svg>
                </span>
                <span className="alt-fact-k">{a.k}</span>
                <span className="alt-fact-v">{a.v}</span>
              </div>
            </Reveal>
          ))}
          <div className="alt-about-mid">
            <h2 className="alt-big">About me</h2>
            <p className="alt-about-copy">
              I build AI systems for businesses in the UK, the US and Australia, from a desk in the Philippines. Most
              projects start as a spreadsheet somebody updates by hand, a call nobody answers, or a report that takes a
              day to assemble. I build the thing that ends it.
            </p>
            <a className="alt-pill" href="#contact">
              Contact me <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="alt-sec">
        <h2 className="alt-big alt-left">Services</h2>
        <p className="alt-sub">One person from first call to handover, so nothing gets lost in a hand-off.</p>
        <div className="alt-svc-grid">
          {BUILD.map((b) => (
            <Reveal key={b.n}>
              <article className="alt-svc">
                <span className="alt-svc-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {SVC_ART[b.art]}
                  </svg>
                </span>
                <span className="alt-num">{b.n}</span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
                <span className="alt-svc-stack">{b.points.join(" · ")}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED, one build with the recording playing in place */}
      {FEATURED && (
        <section id="featured" className="alt-sec alt-feat-sec">
          <h2 className="alt-big alt-left">Featured work</h2>
          <p className="alt-sub">Watch one run end to end, rather than take my word for it.</p>
          <Reveal>
            <article className="alt-feat">
              <div className="alt-feat-media">
                <video
                  src={`${BASE}/video/evergreen-walkthrough.mp4`}
                  poster={`${BASE}/images/projects/evergreen-poster.webp`}
                  controls
                  preload="none"
                  playsInline
                  aria-label={`${FEATURED.key} walkthrough`}
                />
                <p className="alt-feat-cap">
                  Six minutes: a call placed end to end, the fields pulled out of it, and the lead landing in the CRM.
                </p>
              </div>
              <div className="alt-feat-copy">
                <p className="alt-entry-kicker">{FEATURED.kicker}</p>
                <h3>{FEATURED.key}</h3>
                {FEATURED.scale && <p className="alt-entry-scale">{FEATURED.scale}</p>}
                <p className="alt-entry-desc">{FEATURED.summary}</p>
                <ul className="alt-entry-points">
                  {FEATURED.features.slice(0, 3).map((f) => (
                    <li key={f.name}>
                      <b>{f.name}</b>
                      {f.body}
                    </li>
                  ))}
                </ul>
                <div className="alt-entry-actions">
                  <button className="alt-pill sm" onClick={() => setStudy(FEATURED_INDEX)}>
                    Case study <Arrow />
                  </button>
                  <a className="alt-pill sm" href={`${BASE}/work/`}>
                    Hear both calls <Arrow />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
          {/* the escalation is the half a visitor actually doubts, so the call
              where it fires sits right under the walkthrough */}
          <Reveal delay={80}>
            <div className="alt-feat-call">
              <VoiceSample {...EVERGREEN_URGENT_CALL} />
            </div>
          </Reveal>
        </section>
      )}

      {/* WORK */}
      <section id="work" className="alt-sec">
        <h2 className="alt-big alt-left">Selected work</h2>
        <p className="alt-sub">Live systems in use today. On client systems, names are withheld.</p>
        <div className="alt-work">
          {REST.map(({ c, i }, n) => (
            <Reveal key={c.key}>
              <article className="alt-entry">
                {c.thumb && (
                  <button className="alt-shot" onClick={() => setStudy(i)} aria-label={`Open the ${c.key} case study`}>
                    <img src={`${BASE}${c.thumb}`} alt="" loading="lazy" />
                    <span className="alt-shot-go">
                      Case study <Arrow />
                    </span>
                  </button>
                )}
                <span className="alt-num">{String(n + 1).padStart(2, "0")}</span>
                <p className="alt-entry-kicker">{c.kicker}</p>
                <h3>{c.key}</h3>
                {c.scale && <p className="alt-entry-scale">{c.scale}</p>}
                <div className="alt-entry-actions">
                  <button className="alt-pill sm" onClick={() => setStudy(i)}>
                    Case study <Arrow />
                  </button>
                  {c.live && (
                    <a className="alt-pill sm" href={c.live.href} target="_blank" rel="noopener">
                      Live site <Arrow />
                    </a>
                  )}
                </div>
                <p className="alt-entry-desc">{c.summary}</p>
                <ul className="alt-entry-points">
                  {c.features.slice(0, 3).map((f) => (
                    <li key={f.name}>
                      <b>{f.name}</b>
                      {f.body}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <a className="alt-bigcta" href={`${BASE}/work/`}>
          <span className="alt-bigcta-copy">
            <span className="alt-bigcta-kicker">The build log</span>
            <span className="alt-bigcta-h">Everything else</span>
            <span className="alt-bigcta-sub">
              {PROJECT_COUNT} projects, five dashboards you can click around in, and a recorded call from one of
              the voice agents.
            </span>
          </span>
          <span className="alt-bigcta-go" aria-hidden="true">
            <Arrow />
          </span>
        </a>
      </section>

      {/* PROCESS */}
      <section className="alt-sec">
        <h2 className="alt-big alt-left">How a project goes</h2>
        <p className="alt-sub">Clear scope and price before any work starts.</p>
        <div className="alt-steps">
          {DELIVER.map((d) => (
            <Reveal key={d.n}>
              <div className="alt-step">
                <span className="alt-num">{d.n}</span>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section className="alt-sec">
        <h2 className="alt-big alt-left">What I build with</h2>
        <div className="alt-kit">
          {STACK.map((g) => (
            <Reveal key={g.label}>
              <div className="alt-kit-row">
                <h3>{g.label}</h3>
                <p>{g.items}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOOL WALL */}
      <section className="alt-sec alt-wall-sec">
        <div className="alt-wall">
          {TOOLS.map((t) => (
            <span className="alt-wall-cell" key={t}>
              <img src={`${BASE}/images/tech/${t}.svg`} alt="" loading="lazy" />
            </span>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="alt-sec alt-contact">
        <h2 className="alt-big">Need a system built?</h2>
        <div className="alt-contact-grid">
          <ul className="alt-lines">
            <li>
              <span>Email</span>
              <a href="mailto:j.culinares06@gmail.com">j.culinares06@gmail.com</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={WHATSAPP} target="_blank" rel="noopener">
                +63 976 117 2117
              </a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href="https://linkedin.com/in/john-lemuel-culinares" target="_blank" rel="noopener">
                john-lemuel-culinares
              </a>
            </li>
            <li>
              <span>Based in</span>
              <em>Philippines, on UK and US hours</em>
            </li>
          </ul>
          <ContactForm />
        </div>
      </section>

      <footer className="alt-foot">
        <span>© {new Date().getFullYear()} John Lemuel Culinares</span>
        <a href="#top">Back to top</a>
      </footer>

      {study !== null && <CaseSheet index={study} onClose={() => setStudy(null)} onMove={setStudy} />}
    </div>
  );
}
