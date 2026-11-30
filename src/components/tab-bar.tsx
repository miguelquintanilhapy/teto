"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { Calculator, ClockCounterClockwise, DotsThreeCircle, Gauge, PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr";
import { activeTabIndex } from "@/lib/tabs";

const TABS = [
  { href: "/", label: "Painel", Icon: Gauge },
  { href: "/simular", label: "Simular", Icon: Calculator },
  { href: "/historico", label: "Histórico", Icon: ClockCounterClockwise },
  { href: "/perfil", label: "Mais", Icon: DotsThreeCircle },
] as const;

const HREFS = TABS.map((t) => t.href);

/**
 * No celular, cinco lugares na barra: duas abas, o envio no meio, duas abas. A aba i ocupa o lugar i, ou i+1 depois
 * do meio. No computador (`lg`), não há lugar do meio: o envio fica no topo da barra lateral e as abas seguem em
 * linhas. Por isso a cápsula recebe duas posições: --tab-i (celular, com o pulo) e --tab-raw (computador).
 */
const CENTER_SLOT = 2;
const slotOf = (tab: number) => (tab < CENTER_SLOT ? tab : tab + 1);

/**
 * Barra flutuante no celular (quatro abas e, no meio, o envio num círculo que sai da barra) e barra lateral fixa no
 * computador (o nome do app, o envio por extenso e as abas em linhas). A cápsula da aba escolhida desliza de uma
 * aba para a outra e sai no toque, sem esperar a tela nova carregar.
 */
export function TabBar() {
  const pathname = usePathname();
  // O toque move a cápsula na hora; quando a rota muda, o caminho volta a mandar.
  const [tapped, setTapped] = useState<{ index: number; from: string } | null>(null);
  const routeIndex = activeTabIndex(pathname, HREFS);
  const index = tapped && tapped.from === pathname ? tapped.index : routeIndex;

  const tab = (i: number) => {
    const { href, label, Icon } = TABS[i]!;
    const active = i === index;
    return (
      <Link
        key={href}
        href={href}
        aria-current={i === routeIndex ? "page" : undefined}
        onClick={() => setTapped({ index: i, from: pathname })}
        className={`pressable tab-label relative flex h-[3.5rem] min-w-0 flex-col items-center justify-center gap-0.5 rounded-[1.75rem] lg:h-12 lg:w-full lg:flex-row lg:justify-start lg:gap-3 lg:rounded-[14px] lg:px-3.5 ${
          active ? "text-action" : "text-label-2"
        }`}
      >
        <Icon size={24} weight={active ? "fill" : "regular"} aria-hidden="true" className="shrink-0" />
        <span className="max-w-full truncate px-0.5 text-[0.6875rem] leading-tight font-semibold lg:px-0 lg:text-base">{label}</span>
      </Link>
    );
  };

  const capsuleStyle = {
    "--tab-i": slotOf(index),
    "--tab-raw": index,
  } as CSSProperties;

  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[430px] px-4 pb-[max(1.375rem,env(safe-area-inset-bottom))] lg:top-0 lg:right-auto lg:bottom-auto lg:mx-0 lg:w-64 lg:max-w-none lg:border-r lg:border-sep lg:bg-bg lg:px-4 lg:py-7"
    >
      <div className="hidden items-center gap-2.5 px-2 pb-[22px] text-[1.375rem] font-extrabold tracking-tight lg:flex">
        <Image src="/icon.png" alt="" width={34} height={34} unoptimized className="size-[34px] rounded-[9px]" />
        Teto
      </div>
      <div
        className="glass relative grid grid-cols-5 rounded-[2rem] p-1 lg:flex lg:w-full lg:flex-col lg:rounded-none lg:border-0 lg:bg-transparent! lg:p-0 lg:shadow-none lg:backdrop-blur-none"
        style={{ background: "var(--tabbar)" }}
      >
        {index >= 0 && (
          <span
            aria-hidden="true"
            className="tab-capsule pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/5)] lg:top-0 lg:bottom-auto lg:left-0 lg:h-12 lg:w-full"
            style={capsuleStyle}
          >
            {/* A chave reinicia a esticada a cada troca (só depois do primeiro toque); o deslize é a transição do pai. */}
            {/* Na barra lateral, o fundo é o do cartão: o --selected do tema escuro some sobre o fundo preto. */}
            <span
              key={index}
              className={`block size-full rounded-[1.75rem] bg-[var(--selected)] lg:rounded-[14px] lg:bg-card ${tapped ? "tab-capsule-body" : ""}`}
            />
          </span>
        )}
        {tab(0)}
        {tab(1)}
        {/* O envio de nota: no meio da barra no celular; no topo da barra lateral no computador. */}
        <Link
          href="/enviar"
          className="pressable relative flex h-[3.5rem] min-w-0 flex-col items-center justify-end pb-[0.3125rem] text-label-2 lg:order-1 lg:mb-[18px] lg:h-[52px] lg:w-full lg:flex-row lg:justify-center lg:gap-2 lg:rounded-full lg:bg-primary lg:pb-0 lg:text-on-primary lg:shadow-[var(--glow)]"
        >
          <span
            aria-hidden="true"
            className="absolute -top-[1.625rem] grid size-[3.5rem] place-items-center rounded-full bg-primary text-on-primary shadow-[var(--glow)] lg:hidden"
          >
            <PaperPlaneTilt size={26} weight="fill" />
          </span>
          <PaperPlaneTilt size={20} weight="fill" aria-hidden="true" className="hidden lg:block" />
          <span className="text-[0.6875rem] leading-tight font-semibold whitespace-nowrap lg:text-[1.0625rem]">Enviar nota</span>
        </Link>
        {tab(2)}
        {tab(3)}
      </div>
    </nav>
  );
}
