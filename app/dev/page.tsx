import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  DEV_CASES,
  DEV_EDUCATION,
  DEV_JOBS,
  DEV_PROFILE,
  DEV_SKILLS,
  type DevCase,
} from "@/lib/dev-profile";
import { SITE_URL } from "@/lib/site";

/**
 * Página para recrutadores. Fica fora do grupo (vendas) e do SiteShell de
 * propósito: aqui não entra preço, orçamento nem botão de WhatsApp comercial.
 * É o endereço que o LinkedIn, o CV e o GitHub usam como "Portfólio".
 */

const TITLE = `${DEV_PROFILE.name} | Engenheiro de Software Frontend e Mobile`;
const DESCRIPTION =
  "Engenheiro de Software com 3 anos em produtos web e mobile em produção: React, Next.js, React Native e TypeScript. Cases, experiência e CV.";

export const metadata: Metadata = {
  // absolute: sem o sufixo da marca do estúdio
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/dev" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/dev`,
    type: "profile",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DEV_PROFILE.name,
  jobTitle: "Engenheiro de Software",
  url: `${SITE_URL}/dev`,
  sameAs: [DEV_PROFILE.links.linkedin, DEV_PROFILE.links.github],
  knowsAbout: ["React", "Next.js", "React Native", "TypeScript", "Design System"],
  address: { "@type": "PostalAddress", addressLocality: "Cotia", addressRegion: "SP", addressCountry: "BR" },
};

function ExternalLink({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  const external = href.startsWith("http");
  const className = primary
    ? "inline-flex items-center gap-2 rounded-full bg-on-surface px-5 py-2.5 text-sm font-semibold text-surface transition-opacity hover:opacity-80"
    : "inline-flex items-center gap-2 rounded-full border border-outline-variant px-5 py-2.5 text-sm font-semibold transition-colors hover:border-on-surface";
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <span aria-hidden="true">↗</span>}
    </a>
  );
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-8 text-sm font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
      {children}
    </h2>
  );
}

function CaseCard({ c }: { c: DevCase }) {
  const tall = c.image?.tall;
  const wide = c.image && !tall;
  // Imagem em pé (app) fica ao lado do texto; larga vai em cima, na largura
  // toda; sem imagem, o texto ocupa a linha e não sobra meia tela vazia.
  return (
    <article
      aria-labelledby={`case-${c.id}`}
      className={[
        "grid gap-8 rounded-3xl border border-outline-variant bg-surface-low p-6 sm:p-10",
        tall ? "lg:grid-cols-[1fr_minmax(0,0.6fr)]" : "",
      ].join(" ")}
    >
      {wide && c.image && (
        <div className="overflow-hidden rounded-2xl border border-outline-variant">
          <Image
            src={c.image.src}
            alt={c.image.alt}
            width={c.image.width}
            height={c.image.height}
            sizes="(min-width: 1280px) 1100px, 100vw"
            className="h-auto w-full"
            priority
          />
        </div>
      )}
      <div className="flex max-w-3xl flex-col gap-6">
        <div>
          <p className="text-sm font-medium text-on-surface-variant">{c.kicker}</p>
          <h3 id={`case-${c.id}`} className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            {c.title}
          </h3>
          <p className="mt-4 leading-relaxed text-on-surface-variant">{c.context}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Decisões</h4>
          <ul className="mt-3 flex flex-col gap-2 text-on-surface-variant">
            {c.decisions.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-on-surface" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Resultado</h4>
          <ul className="mt-3 flex flex-col gap-2">
            {c.result.map((r) => (
              <li key={r} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="font-mono text-xs leading-relaxed text-on-surface-variant">{c.stack}</p>

        {c.links && (
          <div className="flex flex-wrap gap-3">
            {c.links.map((l, i) => (
              <ExternalLink key={l.href} href={l.href} primary={i === 0}>
                {l.label}
              </ExternalLink>
            ))}
          </div>
        )}
        {c.privateNote && <p className="text-sm text-on-surface-variant">{c.privateNote}</p>}
      </div>

      {tall && c.image && (
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] self-start overflow-hidden rounded-2xl border border-outline-variant">
          <Image
            src={c.image.src}
            alt={c.image.alt}
            width={c.image.width}
            height={c.image.height}
            sizes="260px"
            className="h-full w-full object-cover"
          />
        </div>
      )}
    </article>
  );
}

export default function DevPage() {
  const { name, title, stackLine, location, summary, links, languages } = DEV_PROFILE;
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <header className="border-b border-outline-variant">
        <nav aria-label="Seções" className="container flex h-16 items-center justify-between gap-4">
          <Link href="/dev" className="font-extrabold tracking-[-0.03em]">
            {name}
          </Link>
          <ul className="hidden gap-6 text-sm text-on-surface-variant sm:flex">
            <li><a href="#cases" className="hover:text-on-surface">Cases</a></li>
            <li><a href="#experiencia" className="hover:text-on-surface">Experiência</a></li>
            <li><a href="#stack" className="hover:text-on-surface">Stack</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section aria-labelledby="hero" className="container py-16 sm:py-24">
          <p className="text-sm font-medium text-on-surface-variant">{location}</p>
          <h1 id="hero" className="mt-4 max-w-4xl text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 text-xl text-on-surface-variant sm:text-2xl">{stackLine}</p>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed">{summary}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ExternalLink href={links.cv} primary>
              Baixar CV (PDF)
            </ExternalLink>
            <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={links.github}>GitHub</ExternalLink>
            <ExternalLink href={`mailto:${links.email}`}>E-mail</ExternalLink>
          </div>
        </section>

        <section aria-labelledby="cases" className="container py-12">
          <SectionTitle id="cases">Cases</SectionTitle>
          <div className="flex flex-col gap-8">
            {DEV_CASES.map((c) => (
              <CaseCard key={c.id} c={c} />
            ))}
          </div>
        </section>

        <section aria-labelledby="experiencia" className="container py-12">
          <SectionTitle id="experiencia">Experiência</SectionTitle>
          <ol className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
            {DEV_JOBS.map((j) => (
              <li key={j.company} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8">
                <div>
                  <p className="font-semibold">{j.company}</p>
                  <p className="text-sm text-on-surface-variant">{j.role}</p>
                  <p className="text-sm text-on-surface-variant">{j.period}</p>
                </div>
                <p className="leading-relaxed text-on-surface-variant">{j.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="stack" className="container py-12">
          <SectionTitle id="stack">Stack</SectionTitle>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {DEV_SKILLS.map((s) => (
              <div key={s.group}>
                <dt className="font-semibold">{s.group}</dt>
                <dd className="mt-1 leading-relaxed text-on-surface-variant">{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="formacao" className="container py-12">
          <SectionTitle id="formacao">Formação e idiomas</SectionTitle>
          <ul className="flex flex-col gap-2 leading-relaxed text-on-surface-variant">
            {DEV_EDUCATION.map((e) => (
              <li key={e}>{e}</li>
            ))}
            <li>{languages}</li>
          </ul>
        </section>
      </main>

      <footer className="container border-t border-outline-variant py-10 text-sm text-on-surface-variant">
        <p>
          {name} · {links.email}
        </p>
      </footer>
    </div>
  );
}
