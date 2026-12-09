import { SOCIALS } from "@/lib/deck-content";
import { knownSite, type Attribution } from "@/lib/attribution";
import { referrerName } from "@/lib/referral";

/**
 * Código de origem na mensagem do WhatsApp (09/dez/2026). A conversa no app
 * não leva UTM nem a página de onde a pessoa veio, então o texto já pronto
 * ganha no fim uma marca curta, tipo "(ref: home-topo, google)": o botão
 * clicado (ou a página) e o canal que trouxe a visita. Quem veio de indicação
 * chega dizendo de quem: "(Indicação de Maria Souza, ref: home-topo)".
 *
 * Aplicado no clique (ClickTracker), então vale pra todo botão do site sem
 * mexer em cada um. Só no número do Vitor: WhatsApp de cliente (nos cases) e
 * o de compartilhar (/indique) passam intactos. A pessoa vê o texto antes de
 * enviar e pode apagar a marca.
 */

const OWN_PATH = new URL(SOCIALS.whatsapp).pathname;

/** Marca de um clique anterior: o mesmo botão clicado de novo em outra página. */
const TAG = / \((?:Indicação de|ref:) [^)]*\)$/;

/** Só letra, número e separador, até 40: o valor vem da URL (?ref=, UTM). */
function clean(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9._/-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

/** Botão marcado com data-origem; sem marca, a página ("home", "cases/zuptos"). */
function placeOf(origem: string, pathname: string): string {
  if (origem && origem !== "pagina") return clean(origem);
  // Fica de fora o que não é nome de página, como o código de /depoimento/<token>
  const path = pathname
    .split("/")
    .filter((s) => /^[a-z][a-z-]*$/.test(s))
    .join("/");
  return path || "home";
}

/** Canal da visita guardado em lib/attribution, ou nada se veio direto. */
function channelOf(a: Attribution | undefined): string | undefined {
  if (!a) return undefined;
  if (a.ref) return clean(a.ref);
  if (a.source) return clean(a.campaign ? `${a.source}/${a.campaign}` : a.source);
  if (a.referrer) return knownSite(a.referrer)?.code ?? clean(a.referrer);
  return undefined;
}

export function tagWhatsapp(
  href: string,
  o: { origem: string; pathname: string; attribution?: Attribution },
): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== "wa.me" || url.pathname !== OWN_PATH) return href;
  // Sem texto pronto não há onde pôr a marca sem inventar uma mensagem
  const text = url.searchParams.get("text")?.replace(TAG, "");
  if (!text) return href;

  const who = referrerName(o.attribution?.ref);
  const place = placeOf(o.origem, o.pathname);
  let tag: string;
  if (who && !text.includes(who)) tag = `(Indicação de ${who}, ref: ${place})`;
  else if (who) tag = `(ref: ${place}, indicacao)`;
  else tag = `(ref: ${[place, channelOf(o.attribution)].filter(Boolean).join(", ")})`;

  // encodeURIComponent, como nos outros links: o "+" do searchParams pode
  // aparecer literal na mensagem
  return `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text} ${tag}`)}`;
}
