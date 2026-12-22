import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Download, Menu, Terminal, X } from 'lucide-react';
import { candidate } from '../data/profile';
import { buttonClassName } from './ui';

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isQuiz = pathname.startsWith('/quiz');

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-emerald-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span>{candidate.fullName}</span>
            <span className="font-mono text-[10px] font-normal text-slate-400">
              {candidate.primaryStackLabel}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {!isQuiz ? (
            <>
              <a
                href="#skills"
                className="rounded-md px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-100"
              >
                Skills
              </a>
              <a
                href="#experience"
                className="rounded-md px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-100"
              >
                Experience
              </a>
              <a
                href="#architecture"
                className="rounded-md px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-100"
              >
                Architecture Lab
              </a>
              <a
                href="#timeline"
                className="rounded-md px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-100"
              >
                Career Arc
              </a>
            </>
          ) : (
            <Link
              to="/"
              className="rounded-md px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-100"
            >
              Portfolio
            </Link>
          )}

          <div className="mx-2 h-5 w-px bg-slate-800" aria-hidden="true" />

          <Link
            to="/quiz"
            aria-current={isQuiz ? 'page' : undefined}
            className={buttonClassName(isQuiz ? 'outline' : 'secondary', 'sm')}
          >
            <BrainCircuit className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Backend Quiz</span>
          </Link>

          <a
            href={candidate.cvPath}
            download={candidate.cvDownloadName}
            className={buttonClassName('ghost', 'sm')}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-800 bg-slate-900 text-slate-200 transition-colors hover:bg-slate-800 md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {!isQuiz ? (
              <>
                <a
                  href="#skills"
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                >
                  Skills
                </a>
                <a
                  href="#experience"
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                >
                  Experience
                </a>
                <a
                  href="#architecture"
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                >
                  Architecture Lab
                </a>
                <a
                  href="#timeline"
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                >
                  Career Arc
                </a>
                <a
                  href="#projects"
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                >
                  Projects &amp; Education
                </a>
              </>
            ) : (
              <Link
                to="/"
                onClick={closeMenu}
                className="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
              >
                Back to Portfolio
              </Link>
            )}

            <div className="my-2 h-px bg-slate-800" />

            <Link
              to="/quiz"
              onClick={closeMenu}
              className={buttonClassName('secondary', 'md', 'justify-start')}
            >
              <BrainCircuit className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Backend Quiz (/quiz)</span>
            </Link>

            <a
              href={candidate.cvPath}
              download={candidate.cvDownloadName}
              onClick={closeMenu}
              className={buttonClassName('primary', 'md', 'justify-start mt-1')}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
