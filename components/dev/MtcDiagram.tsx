/**
 * Antes e depois da plataforma da MTC, sem dado nem tela de cliente: só a forma
 * da arquitetura. Três apps com regra espalhada viraram uma base de código que
 * sobe uma vez por marca.
 */

function Box({ title, detail, strong }: { title: string; detail?: string; strong?: boolean }) {
  return (
    <div
      className={[
        "rounded-xl border px-3 py-2.5",
        strong ? "border-on-surface bg-surface" : "border-outline-variant bg-surface",
      ].join(" ")}
    >
      <p className="text-sm font-semibold leading-tight">{title}</p>
      {detail && <p className="mt-0.5 text-xs leading-snug text-on-surface-variant">{detail}</p>}
    </div>
  );
}

export default function MtcDiagram() {
  return (
    <figure
      aria-label="Arquitetura da plataforma antes e depois da reescrita"
      className="grid gap-4 rounded-2xl border border-outline-variant bg-surface-low p-5 sm:grid-cols-[1fr_auto_1.25fr] sm:items-center sm:p-6"
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-on-surface-variant">Antes</p>
        <Box title="Painel interno" detail="Next.js" />
        <Box title="API da área do cliente" detail="NestJS, schema espelhado à mão" />
        <Box title="Área do cliente" detail="Next.js + Supabase Auth" />
        <p className="text-xs leading-snug text-on-surface-variant">Uma marca, regra de negócio espalhada nos três.</p>
      </div>

      <div aria-hidden="true" className="flex justify-center text-2xl text-on-surface-variant sm:px-1">
        <span className="sm:hidden">↓</span>
        <span className="hidden sm:inline">→</span>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-on-surface-variant">Depois: um código</p>
        <div className="flex flex-col gap-2 rounded-xl border border-dashed border-outline p-2.5">
          <Box title="Design system" detail="Storybook, Material 3, tema por marca" strong />
          <div className="grid grid-cols-2 gap-2">
            <Box title="Painel" detail="React + Vite" />
            <Box title="Área do cliente" detail="React + Vite" />
          </div>
          <Box title="API única" detail="Fastify, Zod, Prisma, BullMQ. Toda a regra mora aqui." />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <p className="rounded-lg bg-on-surface px-3 py-1.5 text-center text-xs font-semibold text-surface">MTC Prop</p>
          <p className="rounded-lg bg-on-surface px-3 py-1.5 text-center text-xs font-semibold text-surface">MTC Global</p>
        </div>
      </div>
      <figcaption className="sr-only">
        Antes: três aplicações separadas para uma marca. Depois: um design system, duas SPAs e uma API únicas, publicadas uma vez para cada marca.
      </figcaption>
    </figure>
  );
}
