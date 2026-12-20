import React from "react";
import { MOBILE_HEADER_IMG } from "./headerImage";

// ======================================================================
// Шапка с картинкой (кресты в облаках) и каталог-карточки с эскизами — для мобильной главной
// ======================================================================

const YANDEX_MAP = "https://yandex.ru/maps/org/poklon/80546272901";
const WHATSAPP = "https://wa.me/79857601022";
const PHONES = [
{ tel: "+79857601022", text: "+7 (985) 760-10-22" },
{ tel: "+79165672233", text: "+7 (916) 567-22-33" }];


function TinyStar() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[11px] w-[11px] fill-[#F5B700]">
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>);

}

// Полоса рейтинга + шапка с картинкой + телефоны под ней
export function MobileHeader({ onHome }: {onHome?: () => void;}) {
  return (
    <>
      <a href={`${YANDEX_MAP}/reviews/`} target="_blank" rel="noreferrer" className="flex h-[30px] w-full items-center justify-center gap-2 bg-mist text-xs text-ink">
        <span className="flex gap-0.5"><TinyStar /><TinyStar /><TinyStar /><TinyStar /><TinyStar /></span>
        Наш рейтинг на Яндекс
      </a>
      <header className="w-full border-b border-line bg-white">
        {/* Картинка целиком по ширине, без размытия; памятники справа видны от креста до подставки */}
        <div className="relative w-full overflow-hidden">
          {/* Телефоны — небольшие, в правом верхнем углу картинки */}
          <div className="absolute right-2 top-2 z-10 flex flex-col items-end text-[12px] font-semibold leading-tight min-[390px]:text-[13px]">
            {PHONES.map((p) =>
            <a key={p.tel} href={`tel:${p.tel}`} className="whitespace-nowrap py-0.5 text-evergreen">{p.text}</a>
            )}
          </div>
          <img src={MOBILE_HEADER_IMG} alt="Два гранитных памятника в облаках" className="block h-auto w-full" />
          <div className="absolute inset-y-0 left-0 w-[50%] pl-3 pr-1 pt-4">
            <a href="#top" onClick={onHome} aria-label="Poklon.ru — на главную" className="block font-logo text-[30px] font-bold leading-none text-evergreen min-[390px]:text-[34px]">Poklon.ru</a>
            <span className="font-elegant mt-1.5 block text-[19px] leading-tight tracking-[0.02em] text-ink min-[390px]:text-[21px]">Гранитная Мастерская</span>
            <span className="font-elegant mt-0.5 block text-[15px] leading-tight text-ink min-[390px]:text-[16px]">Работаем с 2003 года</span>
            <p className="mt-2 text-[12.5px] font-medium leading-snug text-evergreen min-[360px]:text-[14px] min-[390px]:text-[15px]">
              Изготовление и установка памятников на всех кладбищах Москвы и Московской области
            </p>
          </div>
        </div>
      </header>
    </>);

}

// Главные разделы каталога на главной — строго в этом порядке (остальное — в меню «☰»)
export const CATALOG_ITEMS = [
"Вертикальные памятники",
"Горизонтальные памятники",
"Двойные (семейные) памятники",
"Мемориальные комплексы",
"Памятники из цветных гранитов",
"Памятники в виде креста",
"Эксклюзивные арки",
"Церквушки и часовни",
"Гранитные аксессуары"];

// Объёмные модели из полированного гранита (рисунок в коде, до настоящих фото/3D-рендеров Романа)
type Tone = "black" | "red" | "pink";
const TONES: Record<Tone, {face: string[];side: string;top: string;}> = {
  black: { face: ["#0e0e0e", "#2a2a2a", "#5e5e5e", "#262626", "#0c0c0c"], side: "#050505", top: "#6a6a6a" },
  red: { face: ["#3a100a", "#6e2519", "#a04a3a", "#64221a", "#33100b"], side: "#220806", top: "#9a5546" },
  pink: { face: ["#7d4c3c", "#b07a64", "#d4a189", "#a06a55", "#76473a"], side: "#4d2c22", top: "#d8ab95" }
};
const D = { x: 8, y: -6 }; // глубина камня (объём)

function Grad({ id, tone, vertical = false }: {id: string;tone: Tone;vertical?: boolean;}) {
  const c = TONES[tone].face;
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? "0" : "1"} y2={vertical ? "1" : "0"}>
      {c.map((col, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={col} />)}
    </linearGradient>);

}
// Плита: задняя копия со сдвигом даёт толщину, спереди — полированная грань с бликом
function Slab({ d, id, tone }: {d: string;id: string;tone: Tone;}) {
  return (
    <>
      <path d={d} transform={`translate(${D.x},${D.y})`} fill={TONES[tone].side} />
      <path d={d} fill={`url(#${id})`} stroke="rgba(255,255,255,0.28)" strokeWidth={0.8} />
    </>);

}
function Box({ x, y, w, h, id, tone }: {x: number;y: number;w: number;h: number;id: string;tone: Tone;}) {
  const t = TONES[tone];
  return (
    <>
      <polygon points={`${x},${y} ${x + w},${y} ${x + w + D.x},${y + D.y} ${x + D.x},${y + D.y}`} fill={t.top} />
      <polygon points={`${x + w},${y} ${x + w + D.x},${y + D.y} ${x + w + D.x},${y + h + D.y} ${x + w},${y + h}`} fill={t.side} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      <path d={`M${x} ${y + 0.5} H${x + w}`} stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
    </>);

}

export function Model3D({ name, uid, className = "" }: {name: string;uid: string;className?: string;}) {
  const n = name.toLowerCase();
  const f = `f-${uid}`,fv = `fv-${uid}`,r = `r-${uid}`,rv = `rv-${uid}`,pk = `p-${uid}`,pkv = `pv-${uid}`;
  let art: React.ReactNode;
  let base = { x: 52, w: 96, tone: "black" as Tone };

  if (n.includes("горизонт")) {
    base = { x: 22, w: 156, tone: "black" };
    art = <Slab id={f} tone="black" d="M30 182 V86 Q70 52 112 70 T170 70 V182 Z" />;
  } else if (n.includes("двойн")) {
    base = { x: 24, w: 152, tone: "black" };
    art =
    <>
        <Slab id={f} tone="black" d="M32 182 V74 Q66 42 100 70 Q134 42 168 74 V182 Z" />
        <path d="M100 72 V182" stroke="rgba(255,255,255,0.18)" strokeWidth={1} />
      </>;

  } else if (n.includes("комплекс")) {
    base = { x: 14, w: 172, tone: "red" };
    art =
    <>
        <Slab id={r} tone="red" d="M24 182 V112 H50 V182 Z" />
        <Slab id={r} tone="red" d="M150 182 V112 H176 V182 Z" />
        <Slab id={r} tone="red" d="M64 182 V66 L82 56 L84 44 L116 44 L118 56 L136 66 V182 Z" />
        <path d="M74 176 V72 L90 62 H110 L126 72 V176 Z" fill="#141414" stroke="rgba(255,255,255,0.2)" />
      </>;

  } else if (n.includes("цветн")) {
    base = { x: 56, w: 96, tone: "black" };
    art =
    <>
        <Slab id={r} tone="red" d="M64 182 V58 Q64 28 100 28 Q136 28 136 58 V182 Z" />
        <path d="M74 174 V62 Q74 40 100 40 Q126 40 126 62 V174 Z" fill="#151515" stroke="rgba(255,255,255,0.22)" />
      </>;

  } else if (n.includes("крест")) {
    base = { x: 64, w: 76, tone: "black" };
    art =
    <>
        <Slab id={f} tone="black" d="M96 18 H104 V46 H122 V60 H104 V78 H114 V86 H104 V112 H96 V86 H86 V78 H96 V60 H78 V46 H96 Z" />
        <Slab id={f} tone="black" d="M72 182 V130 Q74 116 84 112 H116 Q126 116 128 130 V182 Z" />
        <path d="M80 176 V132 Q100 118 120 132 V176" fill="none" stroke="rgba(255,255,255,0.22)" />
      </>;

  } else if (n.includes("арк")) {
    base = { x: 34, w: 132, tone: "pink" };
    art =
    <>
        <Slab id={pk} tone="pink" d="M44 182 V96 H64 V182 Z" />
        <Slab id={pk} tone="pink" d="M136 182 V96 H156 V182 Z" />
        <path d="M64 182 V104 A36 36 0 0 1 136 104 V182 Z" fill="#161616" />
        <Slab id={pk} tone="pink" d="M38 100 A62 52 0 0 1 162 100 V108 H138 A38 34 0 0 0 62 108 H38 Z" />
        <ellipse cx="100" cy="40" rx="9" ry="10" fill={`url(#${pk})`} />
        <path d="M100 12 V30 M94 18 H106 M96 24 H104" stroke="#8a5a48" strokeWidth={2.2} strokeLinecap="round" />
      </>;

  } else if (n.includes("церк") || n.includes("часов")) {
    base = { x: 44, w: 112, tone: "black" };
    art =
    <>
        <Slab id={f} tone="black" d="M58 182 V96 H142 V182 Z" />
        <Slab id={f} tone="black" d="M50 100 L100 66 L150 100 Z" />
        <Slab id={f} tone="black" d="M88 70 V52 H112 V70 Z" />
        <path d="M86 54 Q86 40 100 30 Q114 40 114 54 Z" fill={`url(#gold-${uid})`} />
        <path d="M100 8 V30 M93 15 H107 M95 22 H105" stroke="#C9A45C" strokeWidth={2.4} strokeLinecap="round" />
        <path d="M90 182 V146 A10 10 0 0 1 110 146 V182 Z" fill="#000" stroke="rgba(255,255,255,0.2)" />
      </>;

  } else if (n.includes("аксессуар")) {
    base = { x: 26, w: 148, tone: "black" };
    art =
    <>
        <path d="M60 182 V170 H82 V182 Z M56 72 H86 L82 80 C98 92 104 108 102 128 C100 152 88 166 71 170 C54 166 42 152 40 128 C38 108 44 92 60 80 Z" fill={`url(#${f})`} stroke="rgba(255,255,255,0.28)" />
        <circle cx="136" cy="160" r="22" fill={`url(#rad-${uid})`} />
        <Slab id={f} tone="black" d="M108 182 V176 H170 V182 Z" />
      </>;

  } else {
    // вертикальный памятник
    art = <Slab id={f} tone="black" d="M62 182 V46 L70 38 H130 L138 46 V182 Z" />;
  }

  return (
    <svg viewBox="0 0 200 220" aria-hidden="true" className={className}>
      <defs>
        <Grad id={f} tone="black" />
        <Grad id={fv} tone="black" vertical />
        <Grad id={r} tone="red" />
        <Grad id={rv} tone="red" vertical />
        <Grad id={pk} tone="pink" />
        <Grad id={pkv} tone="pink" vertical />
        <linearGradient id={`gold-${uid}`} x1="0" x2="1"><stop offset="0" stopColor="#8a6a2c" /><stop offset="0.5" stopColor="#f0d58a" /><stop offset="1" stopColor="#8a6a2c" /></linearGradient>
        <radialGradient id={`rad-${uid}`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#7a7a7a" /><stop offset="0.45" stopColor="#262626" /><stop offset="1" stopColor="#050505" /></radialGradient>
        <radialGradient id={`sh-${uid}`}><stop offset="0" stopColor="#000" stopOpacity="0.35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="104" cy="206" rx="90" ry="9" fill={`url(#sh-${uid})`} />
      <Box x={base.x} y={182} w={base.w} h={22} id={base.tone === "red" ? rv : base.tone === "pink" ? pkv : fv} tone={base.tone} />
      {art}
    </svg>);

}

function Heart({ on }: {on: boolean;}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
    </svg>);

}

// Каталог: крупные объёмные модели по одной в ряд, сердечко «В избранное» и кнопка «Узнать стоимость»
export function CatalogCards({ fav, toggleFav }: {fav: string[];toggleFav: (k: string) => void;}) {
  return (
    <ul className="grid w-full grid-cols-1 gap-5 min-[600px]:grid-cols-2">
      {CATALOG_ITEMS.map((title, i) => {
        const on = fav.includes(title);
        const ask = `${WHATSAPP}?text=${encodeURIComponent(`Здравствуйте! Хочу узнать стоимость: ${title}`)}`;
        return (
          <li key={title} className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_24px_-10px_rgba(31,51,84,0.35)]">
            <button
              type="button"
              onClick={() => toggleFav(title)}
              aria-pressed={on}
              aria-label={on ? `Убрать из избранного: ${title}` : `В избранное: ${title}`}
              className={`absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border shadow-sm transition-colors ${on ? "border-red-200 bg-red-50 text-red-500" : "border-line bg-white text-muted"}`}>
              
              <Heart on={on} />
            </button>
            <div className="grid h-[290px] place-items-center bg-[#f3f3f3] min-[390px]:h-[320px]">
              <Model3D name={title} uid={`m${i}`} className="h-[92%] w-auto" />
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-4">
              <h3 className="min-w-0 text-[19px] font-semibold leading-snug text-ink">{title}</h3>
              <a href={ask} target="_blank" rel="noreferrer" className="shrink-0 rounded-lg bg-evergreen px-3 py-2.5 text-center text-[11px] font-bold uppercase leading-tight tracking-[0.02em] text-white shadow-[0_3px_0_0_#C9A45C] active:translate-y-px">
                Узнать<br />стоимость
              </a>
            </div>
          </li>);

      })}
    </ul>);

}