import React, { useEffect, useState } from "react";
import { slugify } from "./mobileData";

// ======================================================================
// МОБИЛЬНЫЙ КАТАЛОГ — 3 уровня (по ТЗ Лены):
//  1) главная каталога: 5 ключевых разделов (плитки с картинкой);
//  2) страница раздела: формы этого типа лентой — карточки друг за другом;
//  3) карточка формы: крупная картинка, размеры, гранит, оформление,
//     кнопки связи и «В избранное» — ТОЛЬКО здесь.
// Адреса страниц: #/katalog/<раздел>/<форма>/<модель>
// (кнопка «Назад» на телефоне работает).
// Тексты и списки правятся в CATALOG ниже.
// КАК ДОБАВИТЬ НОВУЮ ПОЗИЦИЮ: в нужный раздел в forms дописать строку
//   { title: "Название", shape: "vert-rect" },
// а конкретные модели формы — в её models:
//   models: [{ title: "Модель 1", photo: "ссылка на фото", sizes: ["100×50×8 см"] }]
// Карточки выстраиваются лентой друг за другом — сколько угодно.
// ======================================================================

const WHATSAPP = "https://wa.me/79857601022";
const PHONE = { tel: "+79857601022", text: "+7 (985) 760-10-22" };

export type Shape =
"vert-rect" | "vert-wave" | "vert-arch" | "vert-carved" |
"hor-plain" | "hor-flower" | "hor-elite" |
"complex-single" | "complex-family" | "complex-cross" |
"excl-aurora" | "excl-bahama" | "excl-tan" | "excl-romantic" | "excl-g614" | "excl-sunset" |
"fence" | "vase" | "bench" | "lamp";

// ---------------------------------------------------------------- переключатель гранита (утверждено Леной)
// Порядок: Чёрный → Соль-перец → Дымовский → Bahama Blue → Aurora.
// Квадратик = цвет камня; когда будут фото образцов — заменить swatch на ссылку на фото.
export const STONES = [
{ name: "Чёрный", swatch: "linear-gradient(135deg,#0b0b0b,#2b2b2b 45%,#111 55%,#3a3a3a)" },
{ name: "Соль-перец", swatch: "radial-gradient(#3a3a3a 0.8px,transparent 1.3px) 0 0/5px 6px, radial-gradient(#6b6b6b 0.7px,transparent 1.2px) 2px 3px/7px 5px, radial-gradient(#202020 0.6px,transparent 1.1px) 4px 1px/9px 8px, linear-gradient(135deg,#d4d1cc,#bdb9b3)" },
{ name: "Дымовский", swatch: "radial-gradient(#2a1810 0.8px,transparent 1.4px) 0 0/6px 7px, radial-gradient(#d9a07e 0.7px,transparent 1.2px) 3px 2px/8px 6px, linear-gradient(135deg,#7a4a33,#a26a4c 50%,#6b3f2b)" },
{ name: "Bahama Blue", swatch: "linear-gradient(120deg,#3c4652,#6d7a88 30%,#2f3843 55%,#8c97a3 80%,#3a4450)" },
{ name: "Aurora", swatch: "linear-gradient(120deg,#5a3c35,#b88d7d 30%,#3d2a27 50%,#c9a291 75%,#4e3530)" }] as
const;
export type StoneName = (typeof STONES)[number]["name"];

type Model = {
  title: string;
  shape?: Shape; // если нет фото — эскиз (по умолчанию как у формы)
  photo?: string; // ссылка на фото / 3D-рендер (чёрный вариант)
  // фото этой же модели в других гранитах: { "Соль-перец": "ссылка", "Bahama Blue": "ссылка", ... }
  stones?: Partial<Record<StoneName, string>>;
  sizes?: string[];
};
type Form = {
  title: string;
  shape: Shape;
  photo?: string;
  models?: Model[]; // конкретные модели этой формы — лентой; пока пусто
  sizes?: string[]; // настоящие размеры от Романа — вписать сюда, пока пусто
  materials?: string[]; // если у формы свой список камня/материала
};
type Cat = {
  title: string;
  note: string;
  shape: Shape; // картинка на плитке раздела
  materials: string[];
  materialsLabel: string;
  decor: boolean; // показывать «Элементы оформления»
  forms: Form[];
};

// Варианты гранита — из ТЗ Лены
const BASE_GRANITES = ["Чёрный габбро-диабаз", "Цветной камень"];
// Элементы оформления — из раздела «Оформление» каталога (mobileData.tsx)
const DECOR = [
"Гравировка портретов, цветов и букв",
"Накладные буквы (нержавейка, нитрид титана, Caggiati)",
"Портрет на фотокерамике",
"Портрет на стекле",
"3D моделирование. Дизайн-проект"];


export const CATALOG: Cat[] = [
{
  title: "Вертикальные памятники",
  note: "Классика, строгие и резные формы",
  shape: "vert-carved",
  materials: BASE_GRANITES, materialsLabel: "Варианты гранита", decor: true,
  forms: [
  { title: "Прямоугольные классические", shape: "vert-rect" },
  { title: "С волной (скругленные)", shape: "vert-wave" },
  { title: "Арки и купола", shape: "vert-arch" },
  { title: "С резными элементами (кресты, цветы, скосы)", shape: "vert-carved" }]

},
{
  title: "Горизонтальные памятники",
  note: "Семейные, на двух и более человек",
  shape: "hor-plain",
  materials: BASE_GRANITES, materialsLabel: "Варианты гранита", decor: true,
  // формы — из прежнего каталога (меню ☰)
  forms: [
  { title: "Без цветника", shape: "hor-plain" },
  { title: "С цветником", shape: "hor-flower" },
  { title: "Элитные с длинной подставкой", shape: "hor-elite" }]

},
{
  title: "Мемориальные комплексы",
  note: "Полное благоустройство под ключ: цоколь, плитка, стела",
  shape: "complex-single",
  materials: BASE_GRANITES, materialsLabel: "Варианты гранита", decor: true,
  // ВРЕМЕННЫЕ формы — Лена уточнит список
  forms: [
  { title: "Индивидуальные комплексы", shape: "complex-single" },
  { title: "Семейные (двойные) комплексы", shape: "complex-family" },
  { title: "Комплексы с крестом", shape: "complex-cross" }]

},
{
  title: "Цветные граниты",
  note: "Aurora, Bahama Blue, Tan Brown, Romantic Red, G614, Sunset Gold",
  shape: "excl-bahama",
  materials: ["Aurora", "Bahama Blue", "Tan Brown", "Romantic Red", "G614", "Sunset Gold"], materialsLabel: "Варианты гранита", decor: true,
  forms: [
  { title: "Aurora", shape: "excl-aurora" },
  { title: "Bahama Blue", shape: "excl-bahama" },
  { title: "Tan Brown", shape: "excl-tan" },
  { title: "Romantic Red", shape: "excl-romantic" },
  { title: "G614", shape: "excl-g614" },
  { title: "Sunset Gold", shape: "excl-sunset" }]

},
{
  title: "Элементы благоустройства",
  note: "Ограды, вазы, лавочки, лампада",
  shape: "fence",
  materials: BASE_GRANITES, materialsLabel: "Материал", decor: false,
  forms: [
  { title: "Ограды", shape: "fence", materials: ["Гранит", "Металл (железные ограды)", "Комбинированные ограды"] },
  { title: "Вазы", shape: "vase" },
  { title: "Лавочки", shape: "bench" },
  { title: "Лампада", shape: "lamp" }]

}];


// ---------------------------------------------------------------- адреса страниц
type Route = {cat: Cat | null;form: Form | null;model: Model | null;};
function parse(hash: string): Route {
  const m = hash.match(/^#\/katalog\/([^/]+)(?:\/([^/]+))?(?:\/([^/]+))?/);
  if (!m) return { cat: null, form: null, model: null };
  const same = (t: string, x?: string) => !!x && slugify(t) === decodeURIComponent(x);
  const cat = CATALOG.find((c) => same(c.title, m[1])) || null;
  const form = cat?.forms.find((f) => same(f.title, m[2])) || null;
  const model = form?.models?.find((md) => same(md.title, m[3])) || null;
  return { cat, form, model };
}
const catHref = (c: Cat) => `#/katalog/${slugify(c.title)}`;
const formHref = (c: Cat, f: Form) => `${catHref(c)}/${slugify(f.title)}`;
const modelHref = (c: Cat, f: Form, md: Model) => `${formHref(c, f)}/${slugify(md.title)}`;

export function useCatalogRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(typeof window === "undefined" ? "" : window.location.hash));
  useEffect(() => {
    const on = () => {
      const r = parse(window.location.hash);
      setRoute(r);
      if (r.cat) window.scrollTo(0, 0);else
      {
        // возврат к каталогу — прокрутить к нему после отрисовки
        const id = window.location.hash.slice(1);
        if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      }
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

// ---------------------------------------------------------------- рисунки форм (эскизы до фото/3D Романа)
type Tone = "black" | "red" | "pink" | "blue" | "aurora" | "brown" | "romantic" | "light" | "gold";
const TONES: Record<Tone, {face: string[];side: string;top: string;}> = {
  black: { face: ["#0e0e0e", "#2a2a2a", "#5e5e5e", "#262626", "#0c0c0c"], side: "#050505", top: "#6a6a6a" },
  red: { face: ["#3a100a", "#6e2519", "#a04a3a", "#64221a", "#33100b"], side: "#220806", top: "#9a5546" },
  pink: { face: ["#7d4c3c", "#b07a64", "#d4a189", "#a06a55", "#76473a"], side: "#4d2c22", top: "#d8ab95" },
  blue: { face: ["#16243a", "#34506e", "#7f9ab6", "#33506c", "#142136"], side: "#0b1422", top: "#8ea7c0" },
  aurora: { face: ["#4a3a38", "#8c6f66", "#cdb3a6", "#7a625b", "#3e3130"], side: "#2a201f", top: "#c9b1a5" },
  brown: { face: ["#2a1810", "#4e3020", "#7a5440", "#4a2e1f", "#26160e"], side: "#170d08", top: "#86624c" },
  romantic: { face: ["#4e1f17", "#7e3a2c", "#b0665a", "#7a3829", "#481c15"], side: "#2e110c", top: "#b87566" },
  light: { face: ["#a9a29b", "#cdc7c0", "#ebe7e2", "#c8c1ba", "#a29b94"], side: "#7d7770", top: "#f1eeea" },
  gold: { face: ["#9c7f55", "#c8ab7e", "#ead6b2", "#c4a678", "#957950"], side: "#6f5939", top: "#f0dfc0" }
};
const TONE_KEYS = Object.keys(TONES) as Tone[];
const DX = 8,DY = -6;

function Slab({ d, t, u }: {d: string;t: Tone;u: string;}) {
  return (
    <>
      <path d={d} transform={`translate(${DX},${DY})`} fill={TONES[t].side} />
      <path d={d} fill={`url(#g-${t}-${u})`} stroke="rgba(255,255,255,0.28)" strokeWidth={0.8} />
    </>);

}
function Box({ x, y, w, h, t, u }: {x: number;y: number;w: number;h: number;t: Tone;u: string;}) {
  const c = TONES[t];
  return (
    <>
      <polygon points={`${x},${y} ${x + w},${y} ${x + w + DX},${y + DY} ${x + DX},${y + DY}`} fill={c.top} />
      <polygon points={`${x + w},${y} ${x + w + DX},${y + DY} ${x + w + DX},${y + h + DY} ${x + w},${y + h}`} fill={c.side} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#gv-${t}-${u})`} />
      <path d={`M${x} ${y + 0.5} H${x + w}`} stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
    </>);

}
const SIDE_POSTS = (u: string, t: Tone) =>
<>
    <Slab u={u} t={t} d="M16 182 V126 H34 V182 Z" />
    <Slab u={u} t={t} d="M166 182 V126 H184 V182 Z" />
  </>;

const PANEL = "rgba(255,255,255,0.22)";

function draw(shape: Shape, u: string): {base: {x: number;w: number;t: Tone;} | null;art: React.ReactNode;} {
  const B = (x: number, w: number, t: Tone = "black") => ({ x, w, t });
  switch (shape) {
    case "vert-rect":
      return { base: B(52, 96), art: <Slab u={u} t="black" d="M62 182 V40 H138 V182 Z" /> };
    case "vert-wave":
      return { base: B(52, 96), art: <Slab u={u} t="black" d="M62 182 V52 Q81 26 100 44 Q119 62 138 36 V182 Z" /> };
    case "vert-arch":
      return { base: B(52, 96), art: <Slab u={u} t="black" d="M62 182 V74 A38 38 0 0 1 138 74 V182 Z" /> };
    case "vert-carved":
      return {
        base: B(52, 96),
        art:
        <>
            <Slab u={u} t="black" d="M62 182 V60 L82 40 H138 V182 Z" />
            <path d="M112 56 V100 M101 68 H123" stroke="rgba(255,255,255,0.45)" strokeWidth={2.2} strokeLinecap="round" />
            <path d="M80 172 C78 160 82 150 86 146 M86 146 c-6 -2 -8 -8 -4 -11 c3 -3 8 -1 8 3 c1 -5 7 -6 9 -2 c2 4 -2 9 -7 10 Z M80 162 c-5 -1 -8 -5 -6 -8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={1.4} strokeLinecap="round" />
          </>

      };
    case "hor-plain":
      return { base: B(22, 156), art: <Slab u={u} t="black" d="M30 182 V92 Q70 62 112 78 T170 76 V182 Z" /> };
    case "hor-flower":
      return {
        base: null,
        art:
        <>
            <Box u={u} t="black" x={40} y={160} w={120} h={12} />
            <Slab u={u} t="black" d="M48 160 V84 Q100 58 152 84 V160 Z" />
            {/* цветник перед стелой */}
            <polygon points="18,192 182,192 196,172 32,172" fill={TONES.black.top} />
            <polygon points="30,189 170,189 182,175 42,175" fill="#2b2420" />
            {[52, 72, 92, 112, 132, 152].map((x) => <circle key={x} cx={x + 6} cy={182} r={2.4} fill="#7aa35a" />)}
            <Box u={u} t="black" x={18} y={192} w={164} h={14} />
          </>

      };
    case "hor-elite":
      return {
        base: B(8, 184),
        art:
        <>
            <Box u={u} t="black" x={34} y={170} w={132} h={12} />
            <Slab u={u} t="black" d="M42 170 V94 Q100 66 158 94 V170 Z" />
          </>

      };
    case "complex-single":
      return {
        base: B(14, 172, "red"),
        art:
        <>
            <Slab u={u} t="red" d="M24 182 V112 H50 V182 Z" />
            <Slab u={u} t="red" d="M150 182 V112 H176 V182 Z" />
            <Slab u={u} t="red" d="M64 182 V66 L82 56 L84 44 L116 44 L118 56 L136 66 V182 Z" />
            <path d="M74 176 V72 L90 62 H110 L126 72 V176 Z" fill="#141414" stroke="rgba(255,255,255,0.2)" />
          </>

      };
    case "complex-family":
      return {
        base: B(8, 184),
        art:
        <>
            {SIDE_POSTS(u, "black")}
            <Slab u={u} t="black" d="M42 182 V74 Q71 46 100 70 Q129 46 158 74 V182 Z" />
            <path d="M100 72 V182" stroke="rgba(255,255,255,0.18)" strokeWidth={1} />
          </>

      };
    case "complex-cross":
      return {
        base: B(8, 184),
        art:
        <>
            {SIDE_POSTS(u, "black")}
            <Slab u={u} t="black" d="M96 24 H104 V40 H118 V49 H104 V80 H96 V49 H82 V40 H96 Z" />
            <Slab u={u} t="black" d="M62 182 V80 H138 V182 Z" />
          </>

      };
    case "excl-aurora":
    case "excl-bahama":
    case "excl-tan":
    case "excl-romantic":
    case "excl-g614":
    case "excl-sunset":{
        const t: Tone = ({ "excl-aurora": "aurora", "excl-bahama": "blue", "excl-tan": "brown", "excl-romantic": "romantic", "excl-g614": "light", "excl-sunset": "gold" } as const)[shape];
        return {
          base: B(56, 96),
          art:
          <>
            <Slab u={u} t={t} d="M64 182 V58 Q64 28 100 28 Q136 28 136 58 V182 Z" />
            <path d="M74 174 V62 Q74 40 100 40 Q126 40 126 62 V174 Z" fill="#151515" stroke={PANEL} />
          </>

        };
      }
    case "fence":
      return {
        base: B(14, 172),
        art:
        <>
            <rect x={22} y={124} width={156} height={6} fill={`url(#metal-${u})`} />
            <rect x={22} y={156} width={156} height={6} fill={`url(#metal-${u})`} />
            {[26, 66, 106, 146].map((x) => <path key={x} d={`M${x + 14} 128 V182`} stroke={`url(#metal-${u})`} strokeWidth={3} />)}
            {[20, 60, 100, 140, 160].map((x) => <Slab key={x} u={u} t="black" d={`M${x} 182 V112 L${x + 7} 104 L${x + 14} 112 V182 Z`} />)}
          </>

      };
    case "vase":
      return {
        base: B(66, 68),
        art: <path transform="translate(29,0)" d="M60 182 V170 H82 V182 Z M56 72 H86 L82 80 C98 92 104 108 102 128 C100 152 88 166 71 170 C54 166 42 152 40 128 C38 108 44 92 60 80 Z" fill={`url(#g-black-${u})`} stroke="rgba(255,255,255,0.28)" />
      };
    case "bench":
      return {
        base: null,
        art:
        <>
            <Box u={u} t="black" x={46} y={140} w={18} h={58} />
            <Box u={u} t="black" x={136} y={140} w={18} h={58} />
            <Box u={u} t="black" x={24} y={124} w={152} h={16} />
          </>

      };
    case "lamp":
      return {
        base: B(66, 68),
        art:
        <>
            <Box u={u} t="black" x={76} y={110} w={48} h={72} />
            <rect x={88} y={124} width={24} height={40} rx={10} fill="#1d1208" stroke="rgba(255,255,255,0.3)" />
            <ellipse cx={100} cy={148} rx={4} ry={8} fill="#f2b84b" />
            <ellipse cx={100} cy={150} rx={2} ry={4} fill="#fff1c4" />
            <Slab u={u} t="black" d="M70 110 L100 86 L130 110 Z" />
            <path d="M100 64 V86 M93 71 H107" stroke="#C9A45C" strokeWidth={2.4} strokeLinecap="round" />
          </>

      };
  }
}

export function FormArt({ shape, uid, className = "" }: {shape: Shape;uid: string;className?: string;}) {
  const { base, art } = draw(shape, uid);
  return (
    <svg viewBox="0 0 200 220" aria-hidden="true" className={className}>
      <defs>
        {TONE_KEYS.map((t) =>
        <React.Fragment key={t}>
            <linearGradient id={`g-${t}-${uid}`} x1="0" y1="0" x2="1" y2="0">
              {TONES[t].face.map((c, i) => <stop key={i} offset={i / (TONES[t].face.length - 1)} stopColor={c} />)}
            </linearGradient>
            <linearGradient id={`gv-${t}-${uid}`} x1="0" y1="0" x2="0" y2="1">
              {TONES[t].face.map((c, i) => <stop key={i} offset={i / (TONES[t].face.length - 1)} stopColor={c} />)}
            </linearGradient>
          </React.Fragment>
        )}
        <linearGradient id={`metal-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7d8288" /><stop offset="0.5" stopColor="#e6e9ec" /><stop offset="1" stopColor="#80858b" /></linearGradient>
        <radialGradient id={`sh-${uid}`}><stop offset="0" stopColor="#000" stopOpacity="0.35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="104" cy="208" rx="90" ry="9" fill={`url(#sh-${uid})`} />
      {base && <Box u={uid} t={base.t} x={base.x} y={182} w={base.w} h={22} />}
      {art}
    </svg>);

}

// ---------------------------------------------------------------- значки
function Arrow({ left = false, className = "h-5 w-5" }: {left?: boolean;className?: string;}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d={left ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
    </svg>);

}
function Heart({ on }: {on: boolean;}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
    </svg>);

}
function Back({ href, children }: {href: string;children: React.ReactNode;}) {
  return (
    <a href={href} className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-evergreen">
      <Arrow left className="h-4 w-4" />
      <span className="min-w-0">{children}</span>
    </a>);

}

// ---------------------------------------------------------------- лента карточек (разделы, формы, модели)
// Карточки идут друг за другом с вертикальной прокруткой; на широком экране — в 2 колонки
type FeedItem = {title: string;note?: string;href: string;shape: Shape;photo?: string;uid: string;};
function Feed({ items }: {items: FeedItem[];}) {
  return (
    <ul className="grid w-full grid-cols-1 gap-5 min-[600px]:grid-cols-2">
      {items.map((it) =>
      <li key={it.href}>
          <a href={it.href} className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_24px_-10px_rgba(31,51,84,0.35)] active:scale-[0.99]">
            <div className="grid h-[250px] place-items-center bg-[#f3f3f3] min-[390px]:h-[280px]">
              {it.photo ?
            <img src={it.photo} alt={it.title} loading="lazy" className="h-full w-full object-contain" /> :
            <FormArt shape={it.shape} uid={it.uid} className="h-[90%] w-auto max-w-full" />}
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-4">
              <div className="min-w-0">
                <h3 className="text-[19px] font-semibold leading-snug text-ink">{it.title}</h3>
                {it.note && <p className="mt-1 text-[13px] leading-snug text-muted">{it.note}</p>}
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-evergreen text-white shadow-[0_3px_0_0_#C9A45C]">
                <Arrow />
              </span>
            </div>
          </a>
        </li>
      )}
    </ul>);

}

// ---------------------------------------------------------------- уровень 1: разделы (на главной)
export function CatalogHome() {
  return <Feed items={CATALOG.map((c, i) => ({ title: c.title, note: c.note, href: catHref(c), shape: c.shape, uid: `c${i}` }))} />;
}

// ---------------------------------------------------------------- уровень 2: страница раздела (лента форм)
function CategoryPage({ cat }: {cat: Cat;}) {
  const ci = CATALOG.indexOf(cat);
  return (
    <section aria-labelledby="cat-title" className="space-y-4">
      <Back href="#n-models">Каталог</Back>
      <div>
        <h1 id="cat-title" className="text-2xl font-extrabold tracking-tight text-slate-900">{cat.title}</h1>
        <p className="mt-1 text-sm text-slate-600">{cat.note}</p>
      </div>
      <Feed items={cat.forms.map((f, i) => ({ title: f.title, href: formHref(cat, f), shape: f.shape, photo: f.photo, uid: `f${ci}-${i}` }))} />
    </section>);

}

// ---------------------------------------------------------------- лента моделей формы (когда модели добавлены)
function FormFeed({ cat, form }: {cat: Cat;form: Form;}) {
  return (
    <section aria-labelledby="form-title" className="space-y-4">
      <Back href={catHref(cat)}>{cat.title}</Back>
      <h1 id="form-title" className="text-2xl font-extrabold tracking-tight text-slate-900">{form.title}</h1>
      <Feed items={(form.models || []).map((md, i) => ({ title: md.title, href: modelHref(cat, form, md), shape: md.shape || form.shape, photo: md.photo, uid: `md${i}` }))} />
    </section>);

}

// ---------------------------------------------------------------- уровень 3: карточка формы
function ModelPage({ cat, form, model, fav, toggleFav }: {cat: Cat;form: Form;model: Model | null;fav: string[];toggleFav: (k: string) => void;}) {
  const title = model ? model.title : form.title;
  const shape = model?.shape || form.shape;
  const [stone, setStone] = useState<StoneName>("Чёрный");
  const stonePhoto = stone === "Чёрный" ? undefined : model?.stones?.[stone];
  const basePhoto = model ? model.photo : form.photo;
  const photo = stonePhoto || basePhoto;
  const waiting = stone !== "Чёрный" && !stonePhoto; // фото в этом камне ещё не загружено
  const sizes = model?.sizes || form.sizes;
  const key = `${cat.title} — ${form.title}${model ? ` — ${model.title}` : ""}`;
  const on = fav.includes(key);
  const ask = `${WHATSAPP}?text=${encodeURIComponent(`Здравствуйте! Хочу узнать стоимость: ${key}, гранит: ${stone}`)}`;
  const materials = form.materials || cat.materials;
  const H = "text-sm font-bold text-slate-900";
  return (
    <article aria-labelledby="model-title" className="space-y-5">
      {model ? <Back href={formHref(cat, form)}>{form.title}</Back> : <Back href={catHref(cat)}>{cat.title}</Back>}
      <figure className="overflow-hidden rounded-2xl border border-line bg-[#f3f3f3]">
        <div className="grid h-[320px] place-items-center min-[390px]:h-[360px]">
          {photo ?
          <img src={photo} alt={title} className="h-full w-full object-contain" /> :
          <FormArt shape={shape} uid="model" className="h-[92%] w-auto max-w-full" />}
        </div>
        {!photo && <figcaption className="border-t border-line bg-white px-3 py-1.5 text-center text-[11px] text-muted">Эскиз формы. Фото и 3D-рендеры будут добавлены</figcaption>}
        {photo && waiting && <figcaption className="border-t border-line bg-white px-3 py-1.5 text-center text-[11px] text-muted">Фото в граните {stone} скоро появится — сейчас показан чёрный</figcaption>}
      </figure>

      {/* ВЫБОР ГРАНИТА: нажали на квадратик — главное фото меняется на эту же модель в выбранном камне */}
      <div>
        <p className="text-sm font-bold text-slate-900">Гранит: <span className="font-semibold text-slate-600">{stone}</span></p>
        <div className="mt-2 grid grid-cols-5 gap-2" role="radiogroup" aria-label="Выбор гранита">
          {STONES.map((st) => {
            const sel = st.name === stone;
            return (
              <button key={st.name} type="button" role="radio" aria-checked={sel} onClick={() => setStone(st.name)} className="min-w-0 text-center">
                <span className="block aspect-square w-full rounded-lg" style={{ background: st.swatch, boxShadow: sel ? "0 0 0 2px #fff, 0 0 0 4px #0f172a" : "0 0 0 1px #cbd5e1" }} />
                <span className={`mt-1 block leading-tight ${sel ? "font-bold text-slate-900" : "text-slate-600"}`} style={{ fontSize: 9.5, letterSpacing: -0.2 }}>{st.name}</span>
              </button>);

          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-gold-dark">{cat.title}</p>
        <h1 id="model-title" className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-slate-900">{title}</h1>
      </div>

      <div className="space-y-4 rounded-2xl border border-line bg-white p-4 text-sm text-slate-700 shadow-sm">
        <div>
          <h2 className={H}>Размеры</h2>
          {sizes && sizes.length > 0 ?
          <ul className="mt-1.5 flex flex-wrap gap-2">{sizes.map((s) => <li key={s} className="rounded-md bg-mist px-2.5 py-1">{s}</li>)}</ul> :

          <p className="mt-1">Подбираются под ваш участок — точные размеры подскажет менеджер.</p>
          }
        </div>
        <div>
          <h2 className={H}>{form.materials ? "Материал" : cat.materialsLabel}</h2>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {materials.map((m) => <li key={m} className="rounded-full border border-line bg-slate-50 px-3 py-1 text-[13px]">{m}</li>)}
          </ul>
        </div>
        {cat.decor &&
        <div>
            <h2 className={H}>Элементы оформления</h2>
            <ul className="mt-1.5 space-y-1">
              {DECOR.map((d) => <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold">{d}</li>)}
            </ul>
          </div>
        }
      </div>

      {/* Кнопки связи и избранное — только на этом уровне */}
      <div className="space-y-2.5">
        <a href={ask} target="_blank" rel="noreferrer" className="block w-full rounded-xl bg-evergreen py-3.5 text-center text-sm font-bold uppercase tracking-[0.03em] text-white shadow-[0_3px_0_0_#C9A45C] active:translate-y-px">
          Узнать стоимость
        </a>
        <a href={`tel:${PHONE.tel}`} className="block w-full rounded-xl border-2 border-evergreen py-3 text-center text-sm font-bold text-evergreen">
          Заказать расчёт по телефону
        </a>
        <button
          type="button"
          onClick={() => toggleFav(key)}
          aria-pressed={on}
          className={`flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold ${on ? "border-red-200 bg-red-50 text-red-500" : "border-line bg-white text-slate-700"}`}>
          
          <Heart on={on} />
          {on ? "В избранном" : "В избранное"}
        </button>
      </div>
    </article>);

}

// Страницы уровней 2 и 3 (показываются вместо главной)
export function CatalogPages({ route, fav, toggleFav }: {route: Route;fav: string[];toggleFav: (k: string) => void;}) {
  const { cat, form, model } = route;
  if (!cat) return null;
  if (!form) return <CategoryPage cat={cat} />;
  if (!model && form.models && form.models.length > 0) return <FormFeed cat={cat} form={form} />;
  return <ModelPage key={`${form.title}/${model?.title || ""}`} cat={cat} form={form} model={model} fav={fav} toggleFav={toggleFav} />;
}