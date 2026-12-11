import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import photo from "@/app/(public)/images/vitor-perfil.jpg";
import MtcDiagram from "@/components/dev/MtcDiagram";
import TokenPlayground from "@/components/dev/TokenPlayground";
import { DEV_CASES, DEV_EDUCATION, DEV_JOBS, DEV_PROFILE, DEV_SKILLS, type DevCase } from "@/lib/dev-profile";
import { SITE_URL } from "@/lib/site";

/**
 * Página para recrutadores. Fica fora do grupo (vendas) e do SiteShell de
 * propósito: aqui não entra preço, orçamento nem botão de WhatsApp comercial.
 *
 * O que ela tem de próprio é o hero: em vez de dizer "faço design system", um
 * componente de verdade troca de marca e de modo na frente do recrutador.
 */

const TITLE = `${DEV_PROFILE.name} | Engenheiro de Software Frontend e Mobile`;
const DESCRIPTION =
  "Engenheiro de Software com 3 anos em produtos web e mobile em produção: React, Next.js, React Native e TypeScript. Cases, experiência e CV.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/dev" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/dev`, type: "profile" },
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

const COMPANY_LOGOS = [
  { src: "/logos/mtc.png", alt: "MTC Prop", width: 192, height: 96 },
  { src: "/logos/arqdoor.png", alt: "ArqDoor", width: 381, height: 96 },
  { src: "/logos/egp.png", alt: "Grupo EGP", width: 300, height: 96 },
];

function Action({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={[
        "inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface",
        primary ? "bg-on-surface text-surface hover:opacity-80" : "border border-outline-variant hover:border-on-surface",
      ].join(" ")}
    >
      {children}
    </a>
  );
}

function CaseText({ c }: { c: DevCase }) {
  return (
    <div className="flex max-w-xl flex-col gap-6">
      <div>
        <p className="text-sm text-on-surface-variant">{c.kicker}</p>
        <h3 id={`case-${c.id}`} className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
          {c.title}
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-on-surface-variant">{c.context}</p>
      </div>
      <div>
        <h4 className="font-semibold">O que eu decidi</h4>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-on-surface-variant marker:text-outline">
          {c.decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Resultado</h4>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed marker:text-brand">
          {c.result.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
      <p className="text-sm leading-relaxed text-on-surface-variant">{c.stack}</p>
      {c.links && (
        <div className="flex flex-wrap gap-3">
          {c.links.map((l, i) => (
            <Action key={l.href} href={l.href} primary={i === 0}>
              {l.label}
            </Action>
          ))}
        </div>
      )}
      {c.privateNote && <p className="text-sm text-on-surface-variant">{c.privateNote}</p>}
    </div>
  );
}

export default function DevPage() {
  const { name, title, stackLine, location, summary, links, languages } = DEV_PROFILE;
  const mtc = DEV_CASES.find((c) => c.id === "mtc")!;
  const arqdoor = DEV_CASES.find((c) => c.id === "arqdoor")!;
  const ds = DEV_CASES.find((c) => c.id === "design-system")!;

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <header className="container flex h-16 items-center justify-between gap-4">
        <Link href="/dev" className="font-bold tracking-[-0.02em]">
          {name}
        </Link>
        <nav aria-label="Seções">
          <ul className="hidden gap-6 text-sm text-on-surface-variant sm:flex">
            <li><a href="#trabalho" className="hover:text-on-surface">Trabalho</a></li>
            <li><a href="#trajetoria" className="hover:text-on-surface">Trajetória</a></li>
            <li><a href="#stack" className="hover:text-on-surface">Stack</a></li>
            <li><a href={links.cv} className="font-semibold text-on-surface">CV em PDF</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero: quem eu sou à esquerda, a prova funcionando à direita */}
        <section aria-labelledby="hero-title" className="container grid gap-12 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pt-16">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={photo}
                alt={`Foto de ${name}`}
                width={72}
                height={72}
                priority
                className="size-[72px] rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="flex items-center gap-2 font-semibold">
                  <span className="relative flex size-2.5" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-[#16a34a]" />
                  </span>
                  Aberto a vagas
                </p>
                <p className="text-on-surface-variant">{location}</p>
              </div>
            </div>

            <h1 id="hero-title" className="mt-8 text-[clamp(2.75rem,7vw,5.5rem)] font-black leading-[0.95] tracking-[-0.045em]">
              {title}
            </h1>
            <p className="mt-5 text-xl text-on-surface-variant sm:text-2xl">{stackLine}</p>
            <p className="mt-8 max-w-[60ch] text-lg leading-relaxed">{summary}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Action href={links.cv} primary>
                Baixar CV
              </Action>
              <Action href={links.linkedin}>LinkedIn</Action>
              <Action href={links.github}>GitHub</Action>
              <Action href={`mailto:${links.email}`}>E-mail</Action>
            </div>
          </div>

          <TokenPlayground />
        </section>

        {/* Onde trabalho hoje: prova social antes dos detalhes */}
        <section aria-label="Empresas onde trabalho" className="border-y border-outline-variant">
          <div className="container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-on-surface-variant">Construindo produtos hoje para</p>
            <ul className="flex flex-wrap items-center gap-3">
              {COMPANY_LOGOS.map((l) => (
                <li key={l.alt} className="rounded-xl bg-white px-4 py-2.5 ring-1 ring-black/5">
                  <Image
                    src={l.src}
                    alt={l.alt}
                    width={l.width}
                    height={l.height}
                    className="h-8 w-auto grayscale"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="trabalho" className="container py-24">
          <h2 id="trabalho" className="max-w-2xl text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Trabalho em produção
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-on-surface-variant">
            Dois produtos de clientes, contados sem expor código nem dado de ninguém, e o projeto aberto que mostra a abordagem.
          </p>

          <article aria-labelledby={`case-${mtc.id}`} className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <CaseText c={mtc} />
            <div className="lg:pt-10">
              <MtcDiagram />
            </div>
          </article>

          <article
            aria-labelledby={`case-${arqdoor.id}`}
            className="mt-24 grid gap-10 border-t border-outline-variant pt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
          >
            {arqdoor.image && (
              <div className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[2rem] border-[6px] border-on-surface lg:order-first">
                <Image
                  src={arqdoor.image.src}
                  alt={arqdoor.image.alt}
                  width={arqdoor.image.width}
                  height={arqdoor.image.height}
                  sizes="300px"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <CaseText c={arqdoor} />
          </article>

          <article
            aria-labelledby={`case-${ds.id}`}
            className="mt-24 flex flex-col gap-6 rounded-3xl bg-on-surface p-8 text-surface sm:p-12"
          >
            <p className="text-sm opacity-70">{ds.kicker}</p>
            <h3 id={`case-${ds.id}`} className="max-w-2xl text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
              {ds.title}: o componente do topo da página
            </h3>
            <p className="max-w-2xl text-lg leading-relaxed opacity-80">{ds.context}</p>
            <ul className="grid gap-3 sm:grid-cols-3">
              {ds.result.map((r) => (
                <li key={r} className="rounded-2xl border border-surface/20 p-4 leading-snug">
                  {r}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {ds.links?.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={[
                    "inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface",
                    i === 0 ? "bg-surface text-on-surface" : "border border-surface/40 hover:border-surface",
                  ].join(" ")}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </article>
        </section>

        <section aria-labelledby="trajetoria" className="container py-24">
          <h2 id="trajetoria" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Trajetória
          </h2>
          <ol className="mt-12 max-w-3xl border-l-2 border-outline-variant">
            {DEV_JOBS.map((j) => {
              const current = j.period.includes("hoje");
              return (
                <li key={j.company} className="relative pb-12 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -left-[9px] top-1.5 size-4 rounded-full border-2",
                      current ? "border-on-surface bg-on-surface" : "border-outline bg-surface",
                    ].join(" ")}
                  />
                  <p className="text-sm text-on-surface-variant">{j.period}</p>
                  <h3 className="mt-1 text-xl font-bold">{j.company}</h3>
                  <p className="text-on-surface-variant">{j.role}</p>
                  <p className="mt-3 max-w-[65ch] leading-relaxed">{j.description}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="stack" className="border-t border-outline-variant">
          <div className="container grid gap-12 py-24 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 id="stack" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                Stack
              </h2>
              <div className="mt-8 flex flex-col gap-2 text-on-surface-variant">
                {DEV_EDUCATION.map((e) => (
                  <p key={e}>{e}</p>
                ))}
                <p>{languages}</p>
              </div>
            </div>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {DEV_SKILLS.map((s) => (
                <div key={s.group}>
                  <dt className="font-semibold">{s.group}</dt>
                  <dd className="mt-1.5 leading-relaxed text-on-surface-variant">{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="contato" className="bg-on-surface text-surface">
          <div className="container flex flex-col gap-8 py-24 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="contato" className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1] tracking-[-0.04em]">
              Tem uma vaga de frontend ou mobile? Vamos conversar.
            </h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center rounded-full bg-surface px-6 py-3 font-semibold text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
              >
                {links.email}
              </a>
              <a
                href={links.cv}
                className="inline-flex items-center rounded-full border border-surface/40 px-6 py-3 font-semibold hover:border-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
              >
                Baixar CV
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
