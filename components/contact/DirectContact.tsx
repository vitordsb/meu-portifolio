import Image from "next/image";
import photo from "@/app/(public)/images/vitor-perfil.jpg";
import { BRAND } from "@/lib/site";

/**
 * Rosto de quem responde, logo abaixo dos botões de WhatsApp (09/dez/2026).
 * Quem contrata empresa pequena quer saber com quem vai falar; antes a foto
 * só aparecia no card "Especialista dedicado", longe dos contatos. Junta a
 * promessa de resposta em até 1 hora (HBR, 2011), que já ficava aqui.
 *
 * Sem hook: serve na home (cliente) e nas páginas de serviço (servidor).
 * `dark` pro bloco escuro do convite final.
 */
export default function DirectContact({
  pt,
  dark = false,
  className = "",
}: {
  pt: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-sm ${dark ? "opacity-80" : "text-on-surface-variant"} ${className}`}
    >
      <span
        className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ${
          dark ? "ring-surface/30" : "ring-outline-variant"
        }`}
      >
        {/* O nome está no texto ao lado: a foto não precisa repetir */}
        <Image src={photo} alt="" fill sizes="2.5rem" className="object-cover object-top" />
      </span>
      <span>
        {pt ? (
          <>
            Você fala direto com o{" "}
            <strong className={`font-semibold ${dark ? "" : "text-on-surface"}`}>Vitor</strong>, fundador da{" "}
            {BRAND.name}. Resposta no WhatsApp em até 1 hora, em horário comercial.
          </>
        ) : (
          <>
            You talk directly to{" "}
            <strong className={`font-semibold ${dark ? "" : "text-on-surface"}`}>Vitor</strong>, {BRAND.name}&apos;s
            founder. WhatsApp replies within 1 hour during business hours.
          </>
        )}
      </span>
    </p>
  );
}
