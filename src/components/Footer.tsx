import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { candidate } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-slate-100">{candidate.fullName}</p>
          <p className="mt-0.5 text-xs text-slate-400">
            {candidate.title} · {candidate.locationNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
          <a
            href={`mailto:${candidate.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{candidate.email}</span>
          </a>
          {candidate.phone && (
            <a
              href={`tel:${candidate.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{candidate.phone}</span>
            </a>
          )}
          <a
            href={candidate.gitHub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={candidate.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <Link
            to="/quiz"
            className="font-mono text-emerald-400 transition-colors hover:text-emerald-300"
          >
            /quiz
          </Link>
        </div>
      </div>
    </footer>
  );
}
