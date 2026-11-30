"use client";

import { Github, ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";

export function Projects() {
  return (
    <SectionShell
      id="projects"
      kicker="Projects"
      title={
        <>
          Selected <span className="text-gradient">work</span>
        </>
      }
      subtitle="Full-stack products and AI tools I've built and shipped."
    >
      <div className="flex flex-col gap-12">
        {projects.map((project, index) => {
          const hasLiveUrl = Boolean(project.liveUrl);
          const hasGithubUrl = Boolean(project.githubUrl);

          return (
            <article
              key={project.id}
              className={index > 0 ? "border-t border-edge pt-12" : undefined}
            >
              {/* Screenshot - natural aspect ratio, never cropped */}
              {hasLiveUrl ? (
                <Link
                  href={project.liveUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit the ${project.title} live site (opens in a new tab)`}
                  className="group block"
                >
                  <Image
                    src={project.image}
                    alt={`Screenshot of the ${project.title} dashboard`}
                    width={project.width ?? 1920}
                    height={project.height ?? 876}
                    sizes="(min-width: 1024px) 1056px, 100vw"
                    className="block h-auto w-full rounded-2xl border border-edge shadow-card transition-colors duration-300 group-hover:border-teal/40"
                  />
                </Link>
              ) : (
                <Image
                  src={project.image}
                  alt={`Screenshot of the ${project.title} dashboard`}
                  width={project.width ?? 1920}
                  height={project.height ?? 876}
                  sizes="(min-width: 1024px) 1056px, 100vw"
                  className="block h-auto w-full rounded-2xl border border-edge shadow-card transition-colors duration-300 hover:border-teal/40"
                />
              )}

              {/* Text content: two columns on desktop, stacked on mobile */}
              <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,35%)_minmax(0,65%)] lg:gap-12">
                {/* Left column: status, title, subtitle, role, published, buttons */}
                <div className="space-y-4">
                  {project.status === "Live" && (
                    <span className="inline-flex items-center rounded-full border border-teal/30 bg-teal-wash px-3 py-1 text-xs font-semibold text-teal">
                      Live
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-cloud md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-teal/90 md:text-base">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-cloud-soft">
                    <span className="font-medium text-cloud">Role:</span> {project.role}
                  </p>
                  {project.published && (
                    <p className="text-sm text-cloud-faint">
                      Published on {project.published}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {hasLiveUrl && (
                      <Link
                        href={project.liveUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live site`}
                        className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-teal-deep"
                      >
                        <ExternalLink size={14} /> Live site
                      </Link>
                    )}
                    {hasGithubUrl && (
                      <Link
                        href={project.githubUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.02] px-5 py-2.5 text-sm font-semibold text-cloud-soft transition-colors duration-300 hover:border-teal hover:text-teal"
                      >
                        <Github size={14} /> Code
                      </Link>
                    )}
                  </div>
                  {hasLiveUrl && (
                    <p className="text-xs italic text-cloud-faint">
                      Hosted on a free tier, the first load can take a few seconds.
                    </p>
                  )}
                </div>

                {/* Right column: description, highlights, built with, tags */}
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-cloud-soft md:text-base">
                    {project.description}
                  </p>
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex gap-2 text-sm leading-relaxed text-cloud-soft"
                        >
                          <span className="mt-0.5 text-teal" aria-hidden>
                            •
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="text-xs text-cloud-soft md:text-sm">
                    <span className="font-medium text-cloud">Built with:</span>{" "}
                    {project.builtWith}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-md border border-edge bg-white/[0.02] px-2.5 py-1 text-xs text-cloud-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* See all projects on GitHub button */}
      <div className="mt-20 text-center">
        <a
          href="https://github.com/Nosheen24"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline inline-flex items-center gap-2 px-8 py-3 text-sm"
        >
          <Github size={16} /> See all projects on GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </SectionShell>
  );
}
