"use client";

import { Github, Linkedin, Mail, ArrowUp, Download } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

const socials = [
  { icon: Github, href: site.socials.github, label: "GitHub" },
  { icon: Linkedin, href: site.socials.linkedin, label: "LinkedIn" },
  { icon: Mail, href: site.socials.email, label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-edge bg-mist/40">
      <div className="mx-auto max-w-6xl container-px py-16">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
            <div className="max-w-md">
              <a href="#home" className="flex items-baseline gap-1">
                <span className="display text-2xl font-semibold text-cloud">Nosheen</span>
                <span className="text-2xl leading-none text-teal">.</span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-cloud-soft">
                Full-stack developer and AI engineer from Islamabad. I build web products with LLMs, RAG and agents.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-edge text-cloud-soft transition-colors hover:border-teal hover:text-teal"
                  >
                    <s.icon size={16} />
                  </a>
                ))}
                <a
                  href={site.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full border border-edge px-3 py-2 text-xs font-semibold text-cloud-soft transition-colors hover:border-teal hover:text-teal"
                >
                  <Download size={14} /> Résumé
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-edge pt-8 text-xs text-cloud-faint sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} · Designed &amp; built in {site.location}.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-teal"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
