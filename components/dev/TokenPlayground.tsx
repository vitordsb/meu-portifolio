"use client";

import { useState, type CSSProperties } from "react";

/**
 * Demo do hero da /dev: um componente do design system multimarca que troca de
 * marca e de modo só por tokens. O recrutador mexe e vê o argumento, em vez de
 * ler sobre ele. Cores iguais às de src/tokens/brands.ts do repositório
 * vitordsb/multibrand-design-system.
 */

type Mode = "light" | "dark";
type BrandId = "aurora" | "terra";

type Tokens = {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  onPrimary: string;
  success: string;
  onSuccess: string;
  radius: string;
  font: string;
};

const BRANDS: Record<BrandId, { name: string; modes: Record<Mode, Tokens> }> = {
  aurora: {
    name: "Aurora",
    modes: {
      light: {
        bg: "#f7f6fb", surface: "#ffffff", text: "#1b1530", muted: "#5b5472", border: "#d9d4e8",
        primary: "#5b3fd1", onPrimary: "#ffffff", success: "#0e7a3d", onSuccess: "#ffffff",
        radius: "8px", font: "var(--font-inter), system-ui, sans-serif",
      },
      dark: {
        bg: "#0f0b1d", surface: "#221b3a", text: "#f1eefb", muted: "#b3abcc", border: "#3a3258",
        primary: "#b3a2ff", onPrimary: "#1b1530", success: "#7ee2a4", onSuccess: "#052914",
        radius: "8px", font: "var(--font-inter), system-ui, sans-serif",
      },
    },
  },
  terra: {
    name: "Terra",
    modes: {
      light: {
        bg: "#f1efe6", surface: "#ffffff", text: "#1d2418", muted: "#4f5946", border: "#d6d3c2",
        primary: "#2f6b2a", onPrimary: "#ffffff", success: "#2f6b2a", onSuccess: "#ffffff",
        radius: "20px", font: "ui-rounded, 'Nunito', system-ui, sans-serif",
      },
      dark: {
        bg: "#11150e", surface: "#232b1e", text: "#eef2e6", muted: "#b2bca6", border: "#39442f",
        primary: "#9fd68f", onPrimary: "#13200f", success: "#9fd68f", onSuccess: "#13200f",
        radius: "20px", font: "ui-rounded, 'Nunito', system-ui, sans-serif",
      },
    },
  },
};

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-outline-variant bg-surface p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={[
              "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface",
              active ? "bg-on-surface text-surface" : "text-on-surface-variant hover:text-on-surface",
            ].join(" ")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export default function TokenPlayground() {
  const [brand, setBrand] = useState<BrandId>("aurora");
  const [mode, setMode] = useState<Mode>("light");
  const t = BRANDS[brand].modes[mode];

  const vars = {
    "--pg-bg": t.bg,
    "--pg-surface": t.surface,
    "--pg-text": t.text,
    "--pg-muted": t.muted,
    "--pg-border": t.border,
    "--pg-primary": t.primary,
    "--pg-on-primary": t.onPrimary,
    "--pg-success": t.success,
    "--pg-on-success": t.onSuccess,
    "--pg-radius": t.radius,
  } as CSSProperties;

  const shown: [string, string][] = [
    ["primary", t.primary],
    ["surface", t.surface],
    ["text", t.text],
    ["radius", t.radius],
  ];

  return (
    <figure className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Segmented
          label="Marca"
          value={brand}
          onChange={setBrand}
          options={[
            { value: "aurora", label: "Aurora" },
            { value: "terra", label: "Terra" },
          ]}
        />
        <Segmented
          label="Modo"
          value={mode}
          onChange={setMode}
          options={[
            { value: "light", label: "Claro" },
            { value: "dark", label: "Escuro" },
          ]}
        />
      </div>

      <div
        style={{ ...vars, background: "var(--pg-bg)", fontFamily: t.font }}
        className="rounded-[28px] p-5 transition-[background-color] duration-300 motion-reduce:transition-none sm:p-8"
      >
        <div
          style={{
            background: "var(--pg-surface)",
            color: "var(--pg-text)",
            border: "1px solid var(--pg-border)",
            borderRadius: `calc(var(--pg-radius) * 1.5)`,
          }}
          className="flex flex-col gap-4 p-5 transition-colors duration-300 motion-reduce:transition-none"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-bold">Assinatura</p>
            <span
              style={{ background: "var(--pg-success)", color: "var(--pg-on-success)" }}
              className="rounded-full px-2.5 py-0.5 text-xs font-bold"
            >
              Ativo
            </span>
          </div>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Nome no cartão
            <span
              style={{ border: "1px solid var(--pg-border)", borderRadius: "var(--pg-radius)", color: "var(--pg-text)" }}
              className="px-3 py-2 font-normal"
            >
              Ana Souza
            </span>
          </label>
          <p style={{ color: "var(--pg-muted)" }} className="text-sm">
            Sem fidelidade. Cancele quando quiser.
          </p>
          <div className="flex justify-end gap-2">
            <span style={{ color: "var(--pg-primary)" }} className="px-3 py-2 text-sm font-semibold">
              Cancelar
            </span>
            <span
              style={{ background: "var(--pg-primary)", color: "var(--pg-on-primary)", borderRadius: "var(--pg-radius)" }}
              className="px-4 py-2 text-sm font-semibold"
            >
              Confirmar
            </span>
          </div>
        </div>

        <dl
          style={{ color: "var(--pg-muted)" }}
          className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5 font-mono text-xs"
          aria-live="polite"
        >
          {shown.map(([k, v]) => (
            <div key={k} className="flex items-center gap-2">
              {k !== "radius" && (
                <span aria-hidden="true" style={{ background: v, border: "1px solid var(--pg-border)" }} className="size-3 rounded-full" />
              )}
              <dt>{k}</dt>
              <dd style={{ color: "var(--pg-text)" }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figcaption className="text-sm leading-relaxed text-on-surface-variant">
        Componente do meu design system. Troque a marca: o código do componente é o mesmo, só os tokens mudam.{" "}
        <a
          href="https://vitordsb.github.io/multibrand-design-system/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-on-surface underline decoration-outline underline-offset-4 hover:decoration-on-surface"
        >
          Abrir o Storybook
        </a>
      </figcaption>
    </figure>
  );
}
