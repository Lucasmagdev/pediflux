import { Fragment } from "react";

/**
 * Renderiza texto com **negrito** e [link](/caminho). Links viram <a> comuns, o que é
 * o melhor para quem rastreia o site (cada link é um endereço real no HTML do servidor).
 */
export function Rich({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      nodes.push(
        <strong key={k++} className="font-bold text-navy">
          {m[1]}
        </strong>,
      );
    } else {
      nodes.push(
        <a
          key={k++}
          href={m[3]}
          className="font-semibold text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
        >
          {m[2]}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return (
    <>
      {nodes.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}
