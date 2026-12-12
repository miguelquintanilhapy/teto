import { Reveal } from "./reveal";
import { REPO_URL } from "@/lib/links";

/** Números verificáveis no repositório, com a fonte ao lado. Sem depoimento e sem número que não se confira. */
const NUMBERS = [
  {
    value: "26 de 26",
    label: "notas sintéticas lidas certas",
    note: "Na avaliação com gabarito: data, valor, emissor e destinatário. O conjunto é pequeno e as respostas foram gravadas uma vez.",
  },
  {
    value: "0",
    label: "erros silenciosos",
    note: "Nenhuma nota foi aceita sozinha e errada para o limite. Todo valor ainda passa pela sua conferência.",
  },
  {
    value: "480+",
    label: "testes automáticos",
    note: "Limite, risco, previsão, avisos e conciliação são código puro, testado a cada alteração.",
  },
] as const;

/** Prova de que funciona: os números da avaliação e dos testes do projeto, abertos no GitHub. */
export function Evidence() {
  return (
    <section id="evidencias" data-nav="dark" aria-labelledby="evidencias-titulo" className="bg-ink px-4 py-28 sm:px-6 sm:py-40 lg:px-10">
      <div className="mx-auto max-w-[80rem]">
        <Reveal as="p" className="eyebrow text-warn">
          Em números
        </Reveal>
        <Reveal as="h2" id="evidencias-titulo" className="display mt-5 max-w-[19ch] text-[clamp(2.75rem,1.6rem+5vw,6rem)] text-snow">
          O que dá para conferir.
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line-dark lg:mt-20 lg:grid-cols-3">
          {NUMBERS.map(({ value, label, note }, i) => (
            <Reveal as="li" key={label} delay={i * 0.08} className="bg-ink-2 p-8 sm:p-10">
              <p className="display text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] text-snow tabular">{value}</p>
              <h3 className="mt-4 text-[1.25rem] font-semibold leading-tight tracking-[-0.025em] text-snow">{label}</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute-dark">{note}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <p className="text-[1.0625rem] leading-relaxed text-mute-dark">
            Os dados são fictícios e a avaliação é do próprio time.{" "}
            <a href={`${REPO_URL}/blob/main/docs/EVAL-RESULTS.md`} className="link-arrow inline-flex" rel="noopener">
              Veja o método e os resultados no GitHub
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
