import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Check,
  Copy,
  Database,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  MapPin,
  Phone,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import {
  architectureList,
  candidate,
  education,
  experiences,
  projects,
  roleLensOptions,
  skillCategories,
  type ArchitectureId,
  type RoleLens,
} from '../data/profile';
import { ArchitectureDrawer } from '../components/ArchitectureDrawer';
import { TimelineScrubber } from '../components/TimelineScrubber';
import { Badge, Button, Tabs, Toast, buttonClassName } from '../components/ui';

function matchesLens(lenses: RoleLens[], active: RoleLens) {
  if (active === 'all') return true;
  return lenses.includes(active);
}

export function Home() {
  const [lens, setLens] = useState<RoleLens>('all');
  const [activeArchId, setActiveArchId] = useState<ArchitectureId | null>(null);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(candidate.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = candidate.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast(`Copied ${candidate.email} to clipboard`);
    window.setTimeout(() => setCopied(false), 2000);
  }, [showToast]);

  const activeLensMeta = roleLensOptions.find((opt) => opt.value === lens)!;

  // Reorder skill categories so matching lens categories surface first
  const orderedSkillCategories = useMemo(() => {
    if (lens === 'all') return skillCategories;
    return [...skillCategories].sort((a, b) => {
      const aMatch = a.lenses.includes(lens) ? 0 : 1;
      const bMatch = b.lenses.includes(lens) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [lens]);

  // Reorder projects so matching lens projects surface first
  const orderedProjects = useMemo(() => {
    if (lens === 'all') return projects;
    return [...projects].sort((a, b) => {
      const aMatch = a.lenses.includes(lens) ? 0 : 1;
      const bMatch = b.lenses.includes(lens) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [lens]);

  const lensTabOptions = roleLensOptions.map((opt) => ({
    value: opt.value,
    label: opt.label,
  }));

  const ctMatchCount = useMemo(() => {
    const ct = experiences[0];
    return ct.bullets.filter((b) => matchesLens(b.lenses, lens)).length;
  }, [lens]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* ------------------------------------------------------------------ */}
      {/* Hero Section                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="hero-heading" className="border-b border-slate-800 py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <Badge variant="emerald">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                <span>Open to Remote · Location-flexible</span>
              </Badge>
              <Badge variant="neutral" className="font-mono text-[11px]">
                Node.js · NestJS · TypeScript
              </Badge>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl"
            >
              {candidate.fullName}
            </h1>
            <p className="mt-2 text-lg font-medium text-emerald-400 sm:text-xl">
              Backend Engineer — Node.js &amp; NestJS
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {candidate.summary}
            </p>

            {/* Primary CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={candidate.cvPath}
                download={candidate.cvDownloadName}
                className={buttonClassName('primary', 'lg')}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <Button
                variant="secondary"
                size="lg"
                onClick={handleCopyEmail}
                leftIcon={
                  copied ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )
                }
              >
                {copied ? 'Email Copied' : 'Copy Email'}
              </Button>

              <a
                href={candidate.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName('ghost', 'lg')}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </a>

              <a
                href={candidate.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName('ghost', 'lg')}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Verified quick facts card */}
          <aside
            aria-label="Verified profile snapshot"
            className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 lg:col-span-4"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Snapshot · Verified Profile
            </p>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                <dt className="text-slate-400">Backend &amp; APIs</dt>
                <dd className="text-right font-mono text-xs text-slate-100">
                  CT Solutions Private Limited (Nov 2022–Dec 2026)
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                <dt className="text-slate-400">Earlier QA</dt>
                <dd className="text-right font-mono text-xs text-slate-100">
                  PD Steels (2018–2021)
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                <dt className="inline-flex items-center gap-1.5 text-slate-400">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="text-right text-xs text-slate-100">Open to Remote</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-slate-400">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct</span>
                </dt>
                <dd className="text-right font-mono text-xs text-slate-100">
                  {candidate.phone || '\u00A0'}
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <Link
                to="/quiz"
                className="group flex items-center justify-between rounded-lg border border-emerald-400/25 bg-emerald-400/5 px-3.5 py-2.5 text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/10"
              >
                <span className="inline-flex items-center gap-2">
                  <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                  <span>Try 100-Question Backend Quiz</span>
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Role / Lens Filter Bar                                             */}
      {/* ------------------------------------------------------------------ */}
      <section
        aria-label="Role focus lens filter"
        className="border-b border-slate-800 py-8"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
              Role / Lens Filter
            </p>
            <p className="mt-1 text-sm text-slate-300">{activeLensMeta.description}</p>
          </div>
          <Tabs
            options={lensTabOptions}
            value={lens}
            onChange={setLens}
            ariaLabel="Filter portfolio view by role focus"
          />
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Architecture Lab Cards (Interactive Drawer Triggers)               */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="architecture"
        aria-labelledby="architecture-heading"
        className="scroll-mt-20 border-b border-slate-800 py-14"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
              Interactive Architecture Lab
            </p>
            <h2
              id="architecture-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-slate-100"
            >
              Inspect step-by-step backend flows
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Click any card to open the slide-over inspector (<kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd> to close).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {architectureList.map((item) => {
            const matched = matchesLens(item.lenses, lens);
            const icon =
              item.id === 'auth-hardening' ? (
                <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              ) : item.id === 'query-pagination' ? (
                <Database className="h-5 w-5 text-sky-400" aria-hidden="true" />
              ) : (
                <Workflow className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              );

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveArchId(item.id)}
                className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 cursor-pointer ${
                  matched
                    ? 'border-slate-700 bg-slate-900/60 hover:border-emerald-400/60 hover:bg-slate-900'
                    : 'border-slate-800/70 bg-slate-950/60 opacity-60 hover:opacity-100 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950">
                      {icon}
                    </span>
                    <Badge variant={matched && lens !== 'all' ? 'emerald' : 'neutral'} className="font-mono text-[10px]">
                      {item.steps.length} steps
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors">
                    {item.title.replace(' Backend Flow', '')}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs font-medium text-emerald-400">
                  <span>Inspect request flow</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Technical Skills (Honest Scoping + Lens Ordering)                  */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-20 border-b border-slate-800 py-14"
      >
        <div className="mb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
            Technical Skills &amp; Honest Scoping
          </p>
          <h2
            id="skills-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-slate-100"
          >
            Production stack vs. foundational exposure
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Training and prototype technologies are explicitly marked rather than overstated.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {orderedSkillCategories.map((category) => {
            const categoryMatch = matchesLens(category.lenses, lens);
            const orderedSkills =
              lens === 'all'
                ? category.skills
                : [...category.skills].sort((a, b) => {
                    const aM = a.lenses.includes(lens) ? 0 : 1;
                    const bM = b.lenses.includes(lens) ? 0 : 1;
                    return aM - bM;
                  });

            return (
              <div
                key={category.id}
                className={`rounded-xl border p-5 transition-colors duration-150 ${
                  categoryMatch && lens !== 'all'
                    ? 'border-emerald-400/35 bg-slate-900/70'
                    : categoryMatch
                      ? 'border-slate-800 bg-slate-900/45'
                      : 'border-slate-800/60 bg-slate-950/60 opacity-65'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-100">{category.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">{category.description}</p>
                  </div>
                  {lens !== 'all' && categoryMatch && (
                    <Badge variant="emerald" className="shrink-0 font-mono text-[10px]">
                      Focus
                    </Badge>
                  )}
                </div>

                <ul className="mt-4 space-y-2">
                  {orderedSkills.map((skill) => {
                    const skillMatch = matchesLens(skill.lenses, lens);
                    return (
                      <li
                        key={skill.name}
                        className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${
                          skillMatch && lens !== 'all'
                            ? 'border-emerald-400/25 bg-emerald-400/5 text-slate-100'
                            : skillMatch
                              ? 'border-slate-800/90 bg-slate-950/60 text-slate-200'
                              : 'border-slate-800/50 bg-slate-950/30 text-slate-500'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="font-medium">{skill.name}</span>
                          {skill.note && (
                            <p className="mt-0.5 text-xs text-slate-400">{skill.note}</p>
                          )}
                        </div>
                        {skill.exposure && (
                          <Badge variant="amber" className="shrink-0 text-[10px]">
                            Training / Exposure
                          </Badge>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Work Experience                                                    */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="scroll-mt-20 border-b border-slate-800 py-14"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
              Work Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-slate-100"
            >
              Software engineering grounded in QA discipline
            </h2>
          </div>
          {lens !== 'all' && (
            <Badge variant="emerald" className="font-mono text-[11px]">
              {ctMatchCount} highlighted {lens} bullets in CT Solutions Private Limited
            </Badge>
          )}
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => {
            const orderedBullets =
              lens === 'all'
                ? exp.bullets
                : [...exp.bullets].sort((a, b) => {
                    const aM = a.lenses.includes(lens) ? 0 : 1;
                    const bM = b.lenses.includes(lens) ? 0 : 1;
                    return aM - bM;
                  });

            return (
              <article
                key={exp.id}
                className="rounded-xl border border-slate-800 bg-slate-900/45 p-6"
              >
                <div className="flex flex-col gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-slate-100">{exp.role}</h3>
                    </div>
                    <p className="mt-1 text-sm font-medium text-emerald-300">
                      {exp.company} <span className="text-slate-500">·</span>{' '}
                      <span className="font-normal text-slate-400">{exp.domain}</span>
                    </p>
                  </div>
                  <Badge variant="neutral" className="self-start font-mono text-xs">
                    {exp.period}
                  </Badge>
                </div>

                <p className="mt-4 text-sm text-slate-300">{exp.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {orderedBullets.map((bullet) => {
                    const isMatch = matchesLens(bullet.lenses, lens);
                    return (
                      <li
                        key={bullet.id}
                        className={`flex flex-col gap-2 rounded-lg border p-3.5 transition-colors sm:flex-row sm:items-start sm:justify-between ${
                          isMatch && lens !== 'all'
                            ? 'border-emerald-400/30 bg-emerald-400/5 text-slate-100'
                            : isMatch
                              ? 'border-slate-800/80 bg-slate-950/60 text-slate-200'
                              : 'border-slate-800/40 bg-slate-950/25 text-slate-500'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 text-sm leading-relaxed">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isMatch ? 'bg-emerald-400' : 'bg-slate-600'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{bullet.text}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 pl-4 sm:pl-0">
                          <Badge
                            variant={isMatch && lens !== 'all' ? 'emerald' : 'outline'}
                            className="font-mono text-[10px]"
                          >
                            {bullet.tag}
                          </Badge>
                          {bullet.architectureId && (
                            <button
                              type="button"
                              onClick={() => setActiveArchId(bullet.architectureId!)}
                              className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 cursor-pointer"
                            >
                              <span>Flow</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Career Timeline Scrubber                                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="timeline"
        aria-labelledby="timeline-heading"
        className="scroll-mt-20 border-b border-slate-800 py-14"
      >
        <div className="mb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
            Career Arc
          </p>
          <h2
            id="timeline-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-slate-100"
          >
            Mechanical QA (2018–2021) → Backend &amp; Security Engineering (2022–2026)
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Drag the scrubber or choose any stage to see how defect-prevention workflows carry into API design.
          </p>
        </div>

        <TimelineScrubber />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Key Projects & Education                                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 py-14"
      >
        <div className="mb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
            Projects &amp; Education
          </p>
          <h2
            id="projects-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-slate-100"
          >
            Selected work &amp; academic background
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {orderedProjects.map((project, idx) => {
            const matched = matchesLens(project.lenses, lens);
            const colSpan = idx === 0 && !project.isPrototype ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <article
                key={project.id}
                className={`${colSpan} flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  matched && lens !== 'all'
                    ? 'border-emerald-400/35 bg-slate-900/70'
                    : matched
                      ? 'border-slate-800 bg-slate-900/45'
                      : 'border-slate-800/60 bg-slate-950/60 opacity-65'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>{project.isPrototype ? 'Side Project' : 'Featured Backend'}</span>
                    </span>
                    <Badge variant={project.isPrototype ? 'amber' : 'emerald'}>
                      {project.statusLabel}
                    </Badge>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-slate-100">{project.name}</h3>
                  <p className="mt-0.5 text-sm text-emerald-300">{project.subtitle}</p>

                  <ul className="mt-4 space-y-2.5">
                    {project.bullets.map((b) => (
                      <li
                        key={b.text}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{b.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="neutral" className="font-mono text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {project.architectureId && (
                  <div className="mt-6 border-t border-slate-800 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveArchId(project.architectureId!)}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    >
                      Open Architecture Inspector
                    </Button>
                  </div>
                )}
              </article>
            );
          })}

          {/* Education card */}
          <article className="rounded-xl border border-slate-800 bg-slate-900/45 p-6 lg:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-emerald-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                    Education
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-slate-100">
                    {education.degree}
                  </h3>
                  <p className="text-sm text-slate-300">{education.institution}</p>
                </div>
              </div>
              <Badge variant="neutral" className="self-start font-mono text-xs sm:self-center">
                {education.period}
              </Badge>
            </div>
          </article>
        </div>

        {/* Quiz callout footer band */}
        <div className="mt-10 flex flex-col gap-5 rounded-xl border border-emerald-400/25 bg-slate-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
              Interactive Interview Trainer
            </p>
            <h3 className="mt-1 text-lg font-semibold text-slate-100">
              Test backend fundamentals across 100 typed questions
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Node.js, NestJS, Databases &amp; Pagination, REST/Validation, Auth/Security, Stripe, Twilio &amp; Redis/BullMQ.
            </p>
          </div>
          <Link to="/quiz" className={buttonClassName('primary', 'lg', 'shrink-0')}>
            <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            <span>Launch Backend Quiz</span>
          </Link>
        </div>
      </section>

      {/* Architecture Inspector Drawer */}
      <ArchitectureDrawer
        activeId={activeArchId}
        onSelect={setActiveArchId}
        onClose={() => setActiveArchId(null)}
      />

      {/* Clipboard Toast */}
      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </main>
  );
}
