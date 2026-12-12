import { Reveal } from "./reveal";
import { FAQ } from "@/lib/faq";

/**
 * Perguntas frequentes em texto corrido: o que o Teto faz, para quem e os limites, para qualquer leitor
 * (pessoa, buscador ou IA) entender sem rolar a página inteira. O mesmo `FAQ` alimenta os dados estruturados.
 */
export function Faq() {
  return (
    <section id="perguntas" data-nav="dark" aria-labelledby="perguntas-titulo" className="bg-ink px-4 py-28 sm:px-6 sm:py-40 lg:px-10">
      <div className="mx-auto max-w-[80rem]">
        <Reveal as="p" className="eyebrow text-warn">
          Perguntas frequentes
        </Reveal>
        <Reveal as="h2" id="perguntas-titulo" className="display mt-5 max-w-[17ch] text-[clamp(2.75rem,1.6rem+5vw,6rem)] text-snow">
          O que quase todo MEI pergunta.
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line-dark lg:mt-20 lg:grid-cols-2">
          {FAQ.map(({ pergunta, resposta }, i) => (
            <Reveal key={pergunta} delay={i * 0.05} className="bg-ink-2 p-8 sm:p-10 lg:[&:last-child:nth-child(odd)]:col-span-2">
              <h3 className="text-[1.375rem] font-semibold leading-tight tracking-[-0.025em] text-snow">{pergunta}</h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-mute-dark">{resposta}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
