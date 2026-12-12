const TAGS = { div: "div", p: "p", h2: "h2", h3: "h3", li: "li", figure: "figure" } as const;

/**
 * Bloco de conteúdo. Já vem visível e no lugar no HTML do servidor: sem opacidade nem deslocamento
 * iniciais, para que buscadores e IAs que leem a página sem JavaScript vejam o mesmo que uma pessoa.
 * O `delay` fica na assinatura para não mexer nas seções que o passam.
 */
export function Reveal({
  as = "div",
  className,
  children,
  id,
}: {
  as?: keyof typeof TAGS;
  delay?: number;
  y?: number;
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const Tag = TAGS[as];
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  );
}
