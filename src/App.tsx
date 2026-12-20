import React, { FormEvent, useEffect, useState } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  HammerIcon,
  HeartIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MessageCircleIcon,
  PhoneIcon,
  SearchIcon,
  StarIcon,
  StoreIcon,
  TruckIcon,
  WarehouseIcon,
  XIcon } from
"lucide-react";
import { MobileHome } from "./components/MobileHome";
import { Model3D, CATALOG_ITEMS } from "./components/MobileExtras";
import { INFO_MENUS, POPULAR_CEMETERIES, GRANITES } from "./components/mobileData";
import { GuaranteeText, SUB_PAGES, INFO_PAGES } from "./components/infoPages";

type Item = {name: string;children?: string[];};

const YANDEX_MAP = "https://yandex.ru/maps/org/poklon/80546272901";
const YANDEX_MAP_WIDGET = "https://yandex.ru/map-widget/v1/?ll=37.341578%2C56.018990&mode=search&oid=80546272901&ol=biz&z=15";
const WHATSAPP = "https://wa.me/79857601022";
const TELEGRAM = "https://t.me/+79857601022";
const HEADER_BG = "/b_\u0423\u0434\u0430\u043B\u0438\u0442\u044C_\u0442\u043E\u043B\u044C\u043A\u043E_\u0442\u0435\u043D\u044C_.webp";
// Компьютер: подпись под логотипом и дескриптор (текст Лены)
const DESKTOP_TAGLINE = "Гранитная Мастерская";
// Главный заголовок — заглавными и жирным; вторая строка — обычным тонким шрифтом
const DESKTOP_UTP = "Изготавливаем и устанавливаем премиальные памятники с 2003 года";
const DESKTOP_UTP_SUB = "на всех кладбищах Москвы и Московской области.";
// Одинаковый размер и самая тонкая толщина для двух фраз по бокам шапки (левая подпись и нижняя строка адреса)
const SIDE_LINE = "text-[18px] font-light leading-snug";
// Телефон: главный текст под логотипом
const MOBILE_SLOGAN = "Эксклюзивные памятники из импортного гранита: изготовление и монтаж на всех кладбищах Москвы и области.";
// Адрес офиса (текст Лены), по строкам
const ADDRESS_LINES = ["Офис продаж и", "выставка готовых изделий", "г. о. Химки,", "Перепечинское кладбище"];
// Артикулы и цены пока не получены от Романа — показываем честные заглушки
const ARTICLE_PLACEHOLDER = "Арт.: —";
const PRICE_PLACEHOLDER = "Цена по запросу";
// Стиль ссылок в шапке: плавная смена цвета и аккуратное подчёркивание
const LINK = "underline decoration-gold/60 underline-offset-4 transition-colors duration-200 hover:text-evergreen hover:decoration-evergreen";
// Золотая плашка в левом меню каталога
const GOLD_PLATE = "mx-3 mt-3 flex w-[calc(100%-1.5rem)] items-center justify-between rounded-md bg-gold px-4 py-3 text-left text-sm font-bold uppercase tracking-[0.12em] text-evergreen shadow-sm";

// Гранит по цветам — открывается по золотой кнопке «Памятники» и в меню «Каталог гранита»
const GRANITE_COLORS = [
{ name: "Чёрный гранит", swatch: "bg-[#1C1D1F]" },
{ name: "Светлый (белый) гранит", swatch: "bg-[#ECEAE6]" },
{ name: "Серый гранит", swatch: "bg-[#8C9198]" },
{ name: "Красный гранит", swatch: "bg-[#8E3B32]" },
{ name: "Голубой гранит", swatch: "bg-[#5B7A99]" },
{ name: "Зелёный гранит", swatch: "bg-[#3F5F4D]" },
{ name: "Узорчатый гранит (с рисунком)", swatch: "bg-gradient-to-br from-[#1C1D1F] via-[#8C9198] to-[#ECEAE6]" }];


// Главное меню под шапкой (ТЗ Лены): все пункты кликабельны, подкатегории выпадают при наведении
// Порядок по ТЗ Лены. В меню названия выводятся заглавными; «Фото работ» (в центре) — золотая плашка, остальные тёмные.
// «Услуги» открывают список услуг из каталога (там же «Благоустройство»).
const MENU: {label: string;href: string;children?: string[];services?: boolean;gold?: boolean;}[] = [
{ label: "О нас", href: "#about", children: ["Производство", "Склад готовой продукции", "Наши сертификаты и награды"] },
{ label: "Каталог гранита", href: "#granite", children: GRANITE_COLORS.map((c) => c.name) },
{ label: "Фото работ", href: "#works", gold: true },
{ label: "Как сделать заказ", href: "#order", children: ["Оформление в офисе", "Дистанционный заказ", "Выезд менеджера / мастера"] },
{ label: "Оплата и доставка", href: "#payment", children: ["Способы оплаты", "Условия доставки"] },
{ label: "Услуги", href: "#catalog", children: ["Эскизный проект памятника", "Трехмерный дизайн-проект (3D-моделирование)", "Благоустройство", "Фото на керамике", "Фото на стекле", "Граверные работы на памятнике", "Портрет на памятнике", "Установка памятников", "Буквы из бронзы и нержавеющей стали"], services: true }];


// Финальная структура левого меню (утверждена Леной)
const MONUMENTS: Item[] = [
{ name: "Недорогие (экономичные) памятники" },
{ name: "Вертикальные памятники" },
{ name: "Горизонтальные памятники" },
{ name: "Памятники двойные" },
{ name: "Памятники в виде креста" },
{ name: "Памятники в виде книги" },
{ name: "Фигурные памятники" },
{ name: "Памятники валуны (и скала)" },
{ name: "Комбинированные памятники" },
{ name: "Памятники со стеклом" },
{ name: "С художественной резкой", children: ["С березой", "С розами", "В виде сердца", "Скорбь / С ангелом"] },
{ name: "Эксклюзивные памятники" },
{ name: "Памятники женщинам" },
{ name: "Памятники мужчинам" },
{ name: "Памятники детям" },
{ name: "Памятники военным" },
{ name: "Памятники животным" },
{ name: "Православные памятники" },
{ name: "Мусульманские памятники" },
{ name: "Памятники часовни" },
{ name: "Памятники в виде арки" },
{ name: "Мемориальные комплексы" },
{ name: "Гранитный цоколь и ограды" },
{ name: "Памятники из цветных гранитов", children: ["Из черного гранита", "Из светлого гранита", "Из красного гранита", "Из голубого гранита", "Из зеленого гранита"] },
{ name: "Столы и лавочки" },
{ name: "Аксессуары из гранита" }];


const SERVICES: Item[] = [
{ name: "Эскизный проект памятника" },
{ name: "Трехмерный дизайн-проект (3D-моделирование)" },
{ name: "Благоустройство" },
{ name: "Фото на керамике" },
{ name: "Фото на стекле" },
{ name: "Граверные работы на памятнике" },
{ name: "Портрет на памятнике" },
{ name: "Установка памятников" },
{ name: "Буквы из бронзы и нержавеющей стали" }];


const GROUPS = [
{ title: "Памятники", items: MONUMENTS },
{ title: "Услуги", items: SERVICES }];


// «Почему Поклон». Рейтинг 5,0 только в шапке — не повторяем.
const FEATURES = [
{ icon: ClockIcon, title: "С 2003 года", text: "Начинали как крупная оптовая компания и одними из первых привезли в Москву импортный цветной гранит." },
{ icon: WarehouseIcon, title: "Склад в Ногинске", text: "Большой склад готовой продукции: разборные модели — новые, в заводской упаковке. Забрать сразу или отправить в регион." },
{ icon: MapPinIcon, title: "Выставка в Перепечино", text: "Все модели можно увидеть вживую в павильонах у въезда на Перепечинское кладбище." },
{ icon: HammerIcon, title: "Знаем производство изнутри", text: "Руководитель прошёл все этапы производства и лично контролирует каждую установку." },
{ icon: PhoneIcon, title: "Всегда на связи", text: "Берём трубку и отвечаем на вопросы на каждом этапе — клиенты отмечают это в отзывах." },
{ icon: TruckIcon, title: "Доставка в регионы", text: "Отправляем готовые модели со склада по Москве, области и в регионы." }];


const STEPS = [
{ title: "Заявка или звонок", text: "Расскажите, что нужно, или пришлите фото места." },
{ title: "Эскиз и смета", text: "Подберём модель и камень, покажем эскиз и назовём цену." },
{ title: "Изготовление", text: "Памятник, портрет и гравировка. Или готовая модель со склада." },
{ title: "Установка", text: "Доставим, установим и приведём место в порядок." }];


function Stars({ size = "h-4 w-4" }: {size?: string;}) {
  return (
    <span className="inline-flex gap-0.5" aria-label="5 из 5">
      {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} aria-hidden="true" className={`${size} fill-gold text-gold`} />)}
    </span>);

}

// КОМПЬЮТЕР: правый блок шапки. Порядок по списку Лены:
// рейтинг → телефон 1 → телефон 2 → почта, Telegram, WhatsApp (крупно) → «Наш адрес»
function HeaderContacts() {
  return (
    <address className="flex flex-col items-center text-center not-italic text-ink lg:mr-4 xl:mr-8">
      {/* 1. Рейтинг */}
      <a href={YANDEX_MAP} target="_blank" rel="noreferrer" className="group flex items-center gap-4" aria-label="Рейтинг 5,0 на Яндекс Картах">
        <span className="num-oldstyle text-[60px] leading-none text-evergreen">5,0</span>
        <span className="inline-flex flex-col">
          <span className="flex justify-between" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) =>
            <StarIcon key={i} className="h-[34px] w-[34px] fill-gold text-gold" />
            )}
          </span>
          {/* тот же цвет, что и у адреса */}
          <span className="mt-1.5 whitespace-nowrap text-[17px] leading-none text-ink transition-colors duration-200 group-hover:text-evergreen">
            Рейтинг на Яндекс Картах
          </span>
          <span className="mt-0.5 whitespace-nowrap text-sm text-muted">39 отзывов</span>
        </span>
      </a>

      {/* 4. Крупно: «Наша почта» без конверта, ниже Telegram и WhatsApp тем же размером */}
      <div className="mt-3 text-[20px] font-semibold leading-snug text-ink">
        <p className="whitespace-nowrap">
          Наша почта: <a href="mailto:info@poklon.ru" className={LINK}>info@poklon.ru</a>
        </p>
        <p className="mt-0.5 flex items-center justify-center gap-2 whitespace-nowrap">
          <a href={TELEGRAM} target="_blank" rel="noreferrer" className={LINK}>Telegram</a>
          <span aria-hidden="true" className="text-muted">·</span>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className={LINK}>WhatsApp</a>
        </p>
      </div>

      {/* 5. «Наш адрес:» — ОФИС ПРОДАЖ заглавными; ширина плашки прежняя */}
      <div className="mt-4 border-t border-line/70 pt-3 text-[24px] leading-tight text-ink">
        <span className="block text-[15px] font-normal text-muted">Наш адрес:</span>
        <span className="block font-semibold"><span className="uppercase">Офис продаж</span> и</span>
        <span className="block font-semibold">{ADDRESS_LINES[1]}</span>
        {/* Нижняя строка: «г. о.» строчными; «Перепечинское кладбище» — ссылка на Яндекс Карты */}
        <span className={`mt-1 block whitespace-nowrap ${SIDE_LINE}`}>
          {ADDRESS_LINES[2]}{" "}
          <a href={YANDEX_MAP} target="_blank" rel="noreferrer" className={LINK}>{ADDRESS_LINES[3]}</a>
        </span>
      </div>
    </address>);

}

// Блок для прежних клиентов: точка у Химкинского кладбища переехала
function MovedNotice() {
  return (
    <div className="mt-5 border-l-2 border-gold pl-5">
      <p className="text-[15px] leading-relaxed text-ink">
        Нашим заказчикам! Выставка и офис в Химках переехали на Перепечинское кладбище. Телефоны те же.
      </p>
      <a href={YANDEX_MAP} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline">
        <MapPinIcon aria-hidden="true" className="h-4 w-4" />Новый адрес на Яндекс Картах
      </a>
    </div>);

}

// Изящный графический эскиз памятника: тонкие контурные линии на светлом фоне (вместо чёрных силуэтов)
function Sketch({ name, index, className = "" }: {name: string;index: number;className?: string;}) {
  const lower = name.toLowerCase();
  const line = { fill: "none", stroke: "#1F3354", strokeWidth: 1.25, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const face = { fill: "#FFFFFF", stroke: "#1F3354", strokeWidth: 1.25, strokeLinejoin: "round" as const };
  const inner = { fill: "none", stroke: "#C9A45C", strokeWidth: 1, strokeOpacity: 0.9 };
  let body: React.ReactNode;
  let pedestal = { x: 30, w: 60 };

  if (lower.includes("крест") || lower.includes("правосл")) {
    body =
    <>
        <rect x="55" y="16" width="10" height="58" {...face} />
        <rect x="42" y="30" width="36" height="9" {...face} />
        <path d="M38 110 V74 H82 V110 Z" {...face} />
        <path d="M44 104 V80 H76 V104" {...inner} />
      </>;

  } else if (lower.includes("горизонт") || lower.includes("двойн") || lower.includes("книг") || lower.includes("стол") || lower.includes("лавоч")) {
    pedestal = { x: 14, w: 92 };
    body =
    <>
        <path d="M20 110 V74 Q60 54 100 74 V110 Z" {...face} />
        <path d="M27 104 V78 Q60 62 93 78 V104" {...inner} />
        {lower.includes("двойн") || lower.includes("книг") ? <path d="M60 64 V110" {...line} /> : null}
      </>;

  } else if (lower.includes("часов") || lower.includes("арк") || lower.includes("комплекс")) {
    pedestal = { x: 24, w: 72 };
    body =
    <>
        <path d="M32 110 V50 A28 28 0 0 1 88 50 V110 Z" {...face} />
        <path d="M46 110 V58 A14 14 0 0 1 74 58 V110" {...line} />
        <path d="M39 104 V52 A21 21 0 0 1 81 52 V104" {...inner} />
      </>;

  } else if (lower.includes("валун") || lower.includes("скал")) {
    pedestal = { x: 22, w: 76 };
    body =
    <>
        <path d="M28 110 C24 86 34 60 52 50 C66 42 84 52 90 70 C96 88 94 102 92 110 Z" {...face} />
        <path d="M42 100 C42 84 50 70 60 66 C72 62 82 74 82 90" {...inner} />
      </>;

  } else {
    const tops = [
    "M38 110 V48 A22 22 0 0 1 82 48 V110 Z",
    "M38 110 V34 Q50 20 60 30 T82 26 V110 Z",
    "M38 110 V40 L60 22 L82 40 V110 Z",
    "M38 110 V24 H82 V110 Z"];

    const innerTops = [
    "M44 104 V50 A16 16 0 0 1 76 50 V104",
    "M44 104 V38 Q53 29 60 35 T76 32 V104",
    "M44 104 V43 L60 30 L76 43 V104",
    "M44 104 V30 H76 V104"];

    const i = index % tops.length;
    body =
    <>
        <path d={tops[i]} {...face} />
        <path d={innerTops[i]} {...inner} />
      </>;

  }

  return (
    <svg viewBox="0 0 120 132" aria-hidden="true" className={className}>
      {body}
      <rect x={pedestal.x} y="110" width={pedestal.w} height="9" rx="1" {...face} />
      <path d="M10 124 H110" {...line} strokeOpacity={0.35} />
    </svg>);

}

// Компактная карточка: эскиз, название, артикул, цена, кнопка «Узнать стоимость»
function ProductCard({ title, index, onOpen, onAsk }: {title: string;index: number;onOpen?: () => void;onAsk: () => void;}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-line bg-white transition-shadow duration-200 hover:shadow-md">
      <button type="button" onClick={onOpen ?? onAsk} className="grid h-36 place-items-center bg-mist sm:h-40" aria-label={title}>
        <Sketch name={title} index={index} className="h-28 w-auto sm:h-32" />
      </button>
      <div className="flex flex-1 flex-col p-3">
        <button type="button" onClick={onOpen ?? onAsk} className="text-left text-sm font-semibold leading-snug text-ink transition-colors hover:text-evergreen">
          {title}
        </button>
        <p className="mt-1.5 text-xs text-muted">{ARTICLE_PLACEHOLDER}</p>
        <p className="mt-0.5 text-sm font-bold text-evergreen">{PRICE_PLACEHOLDER}</p>
        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={onAsk}
            className="w-full rounded-sm border border-gold px-1 py-2 text-[11px] font-bold uppercase tracking-[0.01em] sm:tracking-[0.08em] text-evergreen transition-colors duration-200 hover:bg-gold">
            
            Узнать стоимость
          </button>
        </div>
      </div>
    </article>);

}

// Мобильная версия (ТЗ Лены) вынесена в файл components/MobileHome.tsx

// Поле поиска по артикулу — контрастная тёмно-синяя кнопка с лупой; в меню подсказка крупная
function SearchBox({ inputClass = "", tall = false }: {inputClass?: string;tall?: boolean;}) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="flex w-full items-center">
      <input
        type="search"
        name="q"
        placeholder="Поиск по артикулу"
        aria-label="Поиск по артикулу"
        className={`${tall ? "h-14 border-y-2 border-evergreen" : "h-10 border border-r-0 border-evergreen/50"} bg-white px-3 text-ink outline-none ${tall ? "text-lg font-medium placeholder:text-[18px] placeholder:font-semibold placeholder:text-evergreen/70" : "text-sm placeholder:text-muted"} focus:border-evergreen ${inputClass}`} />
      
      <button type="submit" aria-label="Найти" className={`grid shrink-0 place-items-center bg-evergreen text-white transition-colors hover:bg-evergreen-light ${tall ? "h-14 w-14 rounded-r-md border-l border-black/25" : "h-10 w-11"}`}>
        <SearchIcon aria-hidden="true" strokeWidth={2.5} className="h-5 w-5" />
      </button>
    </form>);

}

export function App() {
  const [fav, setFav] = useState<string[]>([]);
  const toggleFav = (title: string) => setFav((list) => list.includes(title) ? list.filter((t) => t !== title) : [...list, title]);
  const [pageOpen, setPageOpen] = useState<string | null>(null);
  const [subPageOpen, setSubPageOpen] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [category, setCategory] = useState<string | null>(null);
  const [parent, setParent] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [quickItem, setQuickItem] = useState<string | null>(null);
  const [quickSent, setQuickSent] = useState(false);

  // Когда открыто меню или окно заявки — страница под ним не прокручивается
  useEffect(() => {
    document.body.style.overflow = isMenuOpen || quickItem ? "hidden" : "";
    return () => {document.body.style.overflow = "";};
  }, [isMenuOpen, quickItem]);

  // Шторка каталога закрывается клавишей Esc
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {if (e.key === "Escape") setIsMenuOpen(false);};
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  // Окно заявки закрывается клавишей Esc
  useEffect(() => {
    if (!quickItem) return;
    const onKey = (e: KeyboardEvent) => {if (e.key === "Escape") setQuickItem(null);};
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickItem]);

  // Окно подпункта инфо-полосы закрывается клавишей Esc
  useEffect(() => {
    if (!subPageOpen) return;
    const onKey = (e: KeyboardEvent) => {if (e.key === "Escape") setSubPageOpen(null);};
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [subPageOpen]);

  const askPrice = (title: string) => {setQuickSent(false);setQuickItem(title);};

  const pickCategory = (name: string | null, parentName: string | null = null) => {
    setCategory(name);
    setParent(parentName);
    setIsMenuOpen(false);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggle = (name: string) =>
  setExpanded((list) => list.includes(name) ? list.filter((n) => n !== name) : [...list, name]);

  const submit = (e: FormEvent<HTMLFormElement>) => {e.preventDefault();setSent(true);};
  const submitQuick = (e: FormEvent<HTMLFormElement>) => {e.preventDefault();setQuickSent(true);};

  // Список разделов — один для левого меню (компьютер) и выезжающего меню (телефон).
  // Заголовки — аккуратные золотые плашки. Кнопка «Памятники» открывает гранит по цветам.
  const CategoryList = () =>
  <>
      {GROUPS.map((group) =>
    <div key={group.title}>
          {group.title === "Памятники" ?
      <>
              <button
          type="button"
          onClick={() => setColorsOpen((open) => !open)}
          aria-expanded={colorsOpen}
          className={`${GOLD_PLATE} transition-colors duration-200 hover:bg-gold-dark hover:text-white`}>
          
                Памятники
                <ChevronDownIcon aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${colorsOpen ? "rotate-180" : ""}`} />
              </button>
              {colorsOpen &&
        <ul className="mx-3 mt-1 rounded-b-md border border-t-0 border-gold/50 py-1">
                  {GRANITE_COLORS.map((color) =>
          <li key={color.name}>
                      <button
              type="button"
              onClick={() => pickCategory(color.name, "Памятники")}
              aria-current={category === color.name ? "true" : undefined}
              className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors duration-150 hover:bg-mist hover:text-evergreen ${category === color.name ? "font-bold text-evergreen" : "text-ink"}`}>
              
                        <span aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-line ${color.swatch}`} />
                        {color.name}
                      </button>
                    </li>
          )}
                </ul>
        }
            </> :

      <h2 className={GOLD_PLATE}>{group.title}</h2>
      }
          <ul className="py-2">
            {group.items.map((entry) => {
          const selected = category === entry.name;
          const open = expanded.includes(entry.name) || (entry.children?.includes(category ?? "") ?? false);
          return (
            <li key={entry.name}>
                  <button
                type="button"
                onClick={() => {if (entry.children) {toggle(entry.name);setCategory(entry.name);} else pickCategory(entry.name);}}
                aria-current={selected ? "true" : undefined}
                aria-expanded={entry.children ? open : undefined}
                className={`flex w-full items-center justify-between gap-3 border-l-2 px-5 py-3 text-left text-[15px] transition-colors duration-150 lg:py-2 lg:text-sm ${
                selected ? "border-gold bg-mist font-bold text-evergreen" : "border-transparent text-ink hover:bg-mist hover:text-evergreen"}`
                }>
                
                    {entry.name}
                    {entry.children ?
                <ChevronDownIcon aria-hidden="true" className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} /> :

                <ChevronRightIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
                }
                  </button>
                  {entry.children && open &&
              <ul className="mb-1 ml-5 border-l border-line">
                      <li>
                        <button type="button" onClick={() => pickCategory(entry.name)} className="block w-full py-2 pl-4 pr-5 text-left text-sm font-semibold text-evergreen lg:py-1.5 lg:text-[13px]">Все в разделе</button>
                      </li>
                      {entry.children.map((child) =>
                <li key={child}>
                          <button
                    type="button"
                    onClick={() => pickCategory(child, entry.name)}
                    aria-current={category === child ? "true" : undefined}
                    className={`block w-full py-2 pl-4 pr-5 text-left text-sm transition-colors duration-150 lg:py-1.5 lg:text-[13px] ${category === child ? "font-bold text-evergreen" : "text-muted hover:text-evergreen"}`}>
                    
                            {child}
                          </button>
                        </li>
                )}
                    </ul>
              }
                </li>);

        })}
          </ul>
        </div>
    )}
    </>;


  const sectionTitle = "text-2xl font-bold tracking-[-0.01em] text-ink sm:text-3xl lg:text-4xl";
  const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-gold-dark";
  // Телефон: иконки шапки в одну линию, зона нажатия 44×44
  const touch = "grid h-11 w-11 shrink-0 place-items-center text-ink transition-colors duration-200 active:text-evergreen";

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-white font-sans text-ink">
      {/* ===================== ТЕЛЕФОН (до 1024px) — по ТЗ Лены, файл components/MobileHome.tsx ===================== */}
      <MobileHome onHome={() => pickCategory(null)} />

      {/* ===================== КОМПЬЮТЕР ===================== */}
      <header className="hidden w-full lg:block">
        {/* Шапка: фото с голубым небом целиком, чёткая нижняя граница */}
        <div className="relative isolate overflow-hidden border-b border-line">
          <img
            src={HEADER_BG}
            alt="Гранитные памятники на фоне неба"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
          
          <div aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-[38%] bg-gradient-to-r from-white/90 via-white/60 to-transparent" />
          <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-[36%] bg-gradient-to-l from-white/90 via-white/65 to-transparent" />

          {/* Телефоны — небольшие, в правом верхнем углу шапки */}
          <div className="absolute right-8 top-6 z-10 flex flex-col items-end gap-0.5 text-[13px] font-semibold leading-tight text-ink xl:right-12">
            <a href="tel:+79857601022" className="whitespace-nowrap transition-colors duration-200 hover:text-evergreen">+7 (985) 760-10-22</a>
            <a href="tel:+79165672233" className="whitespace-nowrap transition-colors duration-200 hover:text-evergreen">+7 (916) 567-22-33</a>
          </div>

          <div className="flex min-h-[360px] w-full items-start justify-between gap-10 px-8 py-10 xl:px-12 2xl:px-16">
            {/* ЛЕВАЯ СТОРОНА: логотип, «Гранитная Мастерская», дескриптор */}
            <div className="max-w-[460px]">
              <a href="#top" onClick={() => pickCategory(null)} aria-label="POKLON.RU — на главную" className="block w-fit">
                <span className="block font-logo text-6xl font-bold leading-none text-evergreen xl:text-7xl">POKLON.RU</span>
                <span className="font-elegant mt-3 block text-[44px] leading-tight tracking-[0.01em] text-ink xl:text-[50px]">{DESKTOP_TAGLINE}</span>
                <span className="font-elegant mt-1 block text-[44px] leading-tight tracking-[0.01em] text-ink xl:text-[50px]">Работаем с 2003 года</span>
              </a>
              <div className="mt-6 border-l-[3px] border-gold pl-5 text-evergreen">
                <p className="text-[19px] font-black uppercase leading-[1.2] tracking-[0.01em] xl:text-[22px]">{DESKTOP_UTP}</p>
                <p className={`mt-2 ${SIDE_LINE}`}>{DESKTOP_UTP_SUB}</p>
              </div>
            </div>

            {/* ПРАВАЯ СТОРОНА */}
            <HeaderContacts />
          </div>
        </div>

        {/* Главное меню с выпадающими подкатегориями и поиском по артикулу */}
        <nav aria-label="Основная навигация" className="relative z-30 border-b border-line bg-white">
          {/* Залитые объёмные плашки одной высоты вплотную друг к другу до самого поиска; подсветка с бликом при наведении */}
          <div className="flex items-stretch px-8 py-3 xl:px-12 2xl:px-16">
            <ul className="flex flex-1 items-stretch overflow-visible rounded-l-md shadow-md">
              {MENU.map((item, i) =>
              <li key={item.label} className="group relative flex flex-1">
                  <a
                  href={item.href}
                  className={`menu-btn flex h-14 w-full items-center justify-center gap-1 px-2 text-center text-[13px] font-bold uppercase leading-tight tracking-[0.03em] xl:text-[15px] ${
                  i === 0 ? "rounded-l-md" : "border-l border-black/25"} ${

                  item.gold ?
                  "bg-gradient-to-b from-[#DDBE7E] to-gold text-evergreen shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-3px_0_rgba(0,0,0,0.18)]" :
                  "bg-gradient-to-b from-[#2B3038] to-[#14171C] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-3px_0_rgba(0,0,0,0.35)]"}`
                  }>
                  
                    {item.label}
                    {item.children && <ChevronDownIcon aria-hidden="true" className="h-4 w-4 shrink-0 opacity-80 transition-transform duration-200 group-hover:rotate-180" />}
                  </a>
                  {item.children &&
                <ul className={`invisible absolute top-full z-50 min-w-[270px] border border-line border-t-2 border-t-gold bg-white py-2 opacity-0 shadow-lg transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${i === MENU.length - 1 ? "right-0" : "left-0"}`}>
                      {item.children.map((child) =>
                  <li key={child}>
                          <a
                      href={item.href}
                      onClick={item.services ? (e) => {e.preventDefault();pickCategory(child, "Услуги");} : undefined}
                      className="block px-5 py-2 text-sm text-ink transition-colors duration-150 hover:bg-mist hover:text-evergreen">
                      
                            {child}
                          </a>
                        </li>
                  )}
                    </ul>
                }
                </li>
              )}
            </ul>
            <div className="flex shrink-0 items-stretch shadow-md">
              <SearchBox tall inputClass="hidden w-52 xl:block 2xl:w-64" />
            </div>
          </div>
        </nav>
      </header>

      {/* Инфо-полоса: гарантии, оплата, доставка, установка, кладбище */}
      <div className="hidden border-b border-line bg-white lg:block">
        <div className="mx-auto grid max-w-site grid-cols-5 divide-x divide-line px-4 sm:px-6 lg:px-8">
          {INFO_MENUS.map((item) => {
            const links = item.key === "cemetery" ? POPULAR_CEMETERIES : item.links;
            if (INFO_PAGES[item.key as "guarantee"]) {
              const isOpen = pageOpen === item.key;
              return (
                <div key={item.key} className="relative z-50">
                  <button
                    type="button"
                    onClick={(e) => {e.stopPropagation();setPageOpen((open) => open === item.key ? null : item.key);}}
                    aria-expanded={isOpen}
                    className="flex h-12 w-full items-center justify-center gap-1.5 text-sm font-bold uppercase tracking-[0.04em] text-ink transition-colors duration-150 hover:text-evergreen">
                    
                    {item.label}
                    <ChevronDownIcon aria-hidden="true" className={`h-3.5 w-3.5 text-gold-dark transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen &&
                  <div onClick={(e) => e.stopPropagation()} className={`absolute top-full max-h-[70vh] w-[640px] max-w-[90vw] overflow-y-auto border border-line border-t-2 border-t-gold bg-white p-6 shadow-lg ${item.key === "guarantee" ? "left-0" : "left-1/2 -translate-x-1/2"}`}>
                      {INFO_PAGES[item.key as "guarantee"]}
                    </div>
                  }
                </div>);

            }
            return (
              <div key={item.key} className="group relative">
                <button type="button" className="flex h-12 w-full items-center justify-center gap-1.5 text-sm font-bold uppercase tracking-[0.04em] text-ink transition-colors duration-150 hover:text-evergreen">
                  {item.label}
                  <ChevronDownIcon aria-hidden="true" className="h-3.5 w-3.5 text-gold-dark transition-transform duration-200 group-hover:rotate-180" />
                </button>
                {links.length > 0 &&
                <ul className="invisible absolute left-1/2 top-full z-40 w-60 -translate-x-1/2 border border-line border-t-2 border-t-gold bg-white py-2 opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100">
                    {links.map((link) =>
                  SUB_PAGES[link] ?
                  <li key={link}>
                          <button type="button" onClick={() => setSubPageOpen(link)} className="flex w-full items-center gap-1.5 px-5 py-2 text-left text-sm font-semibold text-ink hover:text-evergreen">
                            {link}
                            <ChevronDownIcon aria-hidden="true" className="h-3.5 w-3.5 -rotate-90 text-gold-dark" />
                          </button>
                        </li> :

                  <li key={link} className="px-5 py-2 text-sm text-ink">{link}</li>

                  )}
                  </ul>
                }
              </div>);

          })}
        </div>
      </div>
      {pageOpen && <div className="fixed inset-0 z-40" onClick={() => setPageOpen(null)} />}

      {subPageOpen && SUB_PAGES[subPageOpen] &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setSubPageOpen(null)}>
          <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} className="relative max-h-[80vh] w-[92vw] max-w-2xl overflow-y-auto border-t-2 border-t-gold bg-white p-8 shadow-2xl">
            <button type="button" aria-label="Закрыть" onClick={() => setSubPageOpen(null)} className="absolute right-4 top-4 text-2xl leading-none text-muted hover:text-ink">×</button>
            {SUB_PAGES[subPageOpen]}
          </div>
        </div>
      }

      <main className="hidden lg:block">
        {/* КАТАЛОГ: аккуратная компактная сетка, заголовок по общей сетке сайта */}
        <section id="catalog" className="scroll-mt-20 lg:scroll-mt-4">
          <div className="mx-auto max-w-site px-4 pb-8 pt-6 sm:px-6 lg:px-8 lg:pb-14 lg:pt-10">
            <div className="grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-10">
              <aside aria-label="Разделы каталога" className="hidden h-fit rounded-md border border-line bg-white lg:block">
                <CategoryList />
              </aside>

              <div className="min-w-0">
                {category &&
                <nav aria-label="Хлебные крошки" className="mb-2 flex flex-wrap items-center gap-2 text-sm text-muted">
                    <button type="button" onClick={() => pickCategory(null)} className="hover:text-evergreen">Каталог</button>
                    {parent && <><span aria-hidden="true">/</span><span>{parent}</span></>}
                    <span aria-hidden="true">/</span><span className="text-ink">{category}</span>
                  </nav>
                }
                <h1 className={`break-words text-[22px] font-bold leading-tight text-ink sm:text-[26px] lg:text-[28px] ${category === null ? "text-center" : ""}`}>{category ?? "Каталог"}</h1>

                {category === null ?
                <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {CATALOG_ITEMS.map((title, i) => {
                    const on = fav.includes(title);
                    const ask = `${WHATSAPP}?text=${encodeURIComponent(`Здравствуйте! Хочу узнать стоимость: ${title}`)}`;
                    return (
                      <li key={title} className="relative flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_10px_24px_-10px_rgba(31,51,84,0.25)]">
                          <button
                          type="button"
                          onClick={() => toggleFav(title)}
                          aria-pressed={on}
                          aria-label={on ? `Убрать из избранного: ${title}` : `В избранное: ${title}`}
                          className={`absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border shadow-sm transition-colors ${on ? "border-red-200 bg-red-50 text-red-500" : "border-line bg-white text-muted"}`}>
                          
                            <HeartIcon aria-hidden="true" className="h-5 w-5" fill={on ? "currentColor" : "none"} />
                          </button>
                          <div className="grid h-[320px] place-items-center bg-[#f3f3f3]">
                            <Model3D name={title} uid={`d${i}`} className="h-[92%] w-auto" />
                          </div>
                          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                            <h3 className="text-lg font-semibold leading-snug text-ink">{title}</h3>
                            <a
                            href={ask}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center rounded-md bg-evergreen px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-evergreen-light">
                            
                              Узнать стоимость
                            </a>
                          </div>
                        </li>);

                  })}
                  </ul> :

                <>
                    <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">Изготовление памятников из гранита с установкой на всех кладбищах Москвы и Московской области.</p>
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                      {["Прямой", "С волной", "Скруглённый", "С фигурным верхом"].map((name, index) =>
                    <ProductCard
                      key={name}
                      title={`Памятник «${name}»`}
                      index={[3, 1, 0, 2][index]}
                      onAsk={() => askPrice(`${category} — памятник «${name}»`)} />

                    )}
                    </div>
                  </>
                }
              </div>
            </div>
          </div>
        </section>

        {/* НЕ УВИДЕЛИ ТОГО, ЧТО НУЖНО */}
        <section className="border-t border-line bg-mist py-6">
          <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <p className="text-lg font-bold text-ink">Не увидели того, что нужно?</p>
            <div className="flex items-center gap-3">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Написать в WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-sm transition-transform duration-150 hover:scale-105">
                <MessageCircleIcon aria-hidden="true" className="h-5 w-5" />
              </a>
              <a href={TELEGRAM} target="_blank" rel="noreferrer" aria-label="Написать в Telegram" className="grid h-11 w-11 place-items-center rounded-full bg-[#229ED9] text-white shadow-sm transition-transform duration-150 hover:scale-105">
                <MessageCircleIcon aria-hidden="true" className="h-5 w-5" />
              </a>
              <a href="mailto:info@poklon.ru" aria-label="Написать на почту" className="grid h-11 w-11 place-items-center rounded-full bg-evergreen text-white shadow-sm transition-transform duration-150 hover:scale-105">
                <MailIcon aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        {/* О НАС / ПОЧЕМУ «ПОКЛОН» */}
        <section id="about" className="scroll-mt-20 border-t border-line bg-white py-12 lg:scroll-mt-4 lg:py-16">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <p className={eyebrow}>Почему «Поклон»</p>
            <h2 className={`mt-2 ${sectionTitle}`}>Более 20 лет работаем с гранитом</h2>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, text }) =>
              <div key={title} className="border-t-2 border-gold pt-5">
                  <Icon aria-hidden="true" className="h-6 w-6 text-gold-dark" />
                  <h3 className="mt-3 text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* КАК СДЕЛАТЬ ЗАКАЗ */}
        <section id="order" className="scroll-mt-20 border-t border-line bg-mist py-12 lg:scroll-mt-4 lg:py-16">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <h2 className={sectionTitle}>Как сделать заказ</h2>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) =>
              <li key={step.title}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-evergreen font-logo text-lg font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.text}</p>
                </li>
              )}
            </ol>
          </div>
        </section>

        {/* КАТАЛОГ ГРАНИТА */}
        <section id="granite" className="scroll-mt-20 border-t border-line bg-white py-12 lg:scroll-mt-4">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <h2 className={`${sectionTitle} text-center`}>Фото гранита</h2>
            <ul className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {GRANITES.map((g) =>
              <li key={g.name} className="flex flex-col items-center gap-2 text-center">
                  <span aria-hidden="true" className={`h-14 w-14 rounded-lg bg-gradient-to-br shadow-sm ring-1 ring-line ${g.grad}`} />
                  <span className="text-xs font-medium text-ink">{g.name}</span>
                </li>
              )}
            </ul>
          </div>
        </section>

        {/* БЛАГОУСТРОЙСТВО */}
        <section id="improvement" className="scroll-mt-20 border-t border-line bg-mist py-12 lg:scroll-mt-4">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <h2 className={sectionTitle}>Благоустройство</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Раздел готовится: оформление захоронений, подсыпка крошки, покраска оград, уход и реставрация.</p>
          </div>
        </section>

        {/* ГАЛЕРЕЯ РАБОТ */}
        <section id="works" className="hidden scroll-mt-20 border-t border-line bg-white py-12 lg:block lg:scroll-mt-4">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <h2 className={`${sectionTitle} text-center`}>Наши работы</h2>
            <p className="mt-3 text-center text-sm leading-6 text-muted">Раздел готовится: здесь будут фотографии установленных памятников.</p>
          </div>
        </section>

        {/* ОПЛАТА И ДОСТАВКА */}
        <section id="payment" className="scroll-mt-20 border-t border-line bg-mist py-12 lg:scroll-mt-4">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <h2 className={sectionTitle}>Оплата и доставка</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Раздел готовится: способы оплаты и условия доставки.</p>
          </div>
        </section>

        {/* ОТЗЫВЫ (рейтинг 5,0 уже в шапке — здесь не повторяем) */}
        <section className="hidden border-t border-line bg-white py-12 lg:block lg:py-16">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={sectionTitle}>Отзывы клиентов</h2>
              <a href={YANDEX_MAP} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline">Все отзывы на Яндекс Картах <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></a>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[0, 1, 2].map((i) =>
              <article key={i} className="border border-line bg-mist p-6">
                  <Stars />
                  <p className="mt-3 font-logo text-lg leading-relaxed text-ink">«Здесь будет текст реального отзыва с Яндекс Карт — дословно»</p>
                  <p className="mt-4 text-sm font-semibold text-muted">Имя клиента · Яндекс Карты</p>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* ЗАЯВКА — компактная форма */}
        <section id="request" className="scroll-mt-20 border-t border-line bg-mist py-12 lg:scroll-mt-4 lg:py-14">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            {sent ?
            <div className="border border-line bg-white p-6 text-center" role="status">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-evergreen text-white"><CheckIcon aria-hidden="true" className="h-5 w-5" /></span>
                <h2 className="mt-4 text-xl font-bold text-ink">Заявка отправлена</h2>
                <p className="mt-2 text-sm text-muted">Мы перезвоним вам в ближайшее время.</p>
              </div> :

            <form onSubmit={submit} className="border border-line bg-white p-6">
                <h2 className="text-xl font-bold text-ink">Заполните форму</h2>
                <p className="mt-1 text-sm text-muted">Перезвоним и рассчитаем стоимость.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <input required name="name" autoComplete="name" placeholder="Ваше имя" aria-label="Ваше имя" className="w-full border border-line bg-white px-4 py-3 text-[15px] outline-none focus:border-evergreen" />
                  <input required name="phone" type="tel" autoComplete="tel" placeholder="Телефон" aria-label="Телефон" className="w-full border border-line bg-white px-4 py-3 text-[15px] outline-none focus:border-evergreen" />
                </div>
                <textarea name="comment" rows={2} placeholder="Комментарий (необязательно)" aria-label="Комментарий" className="mt-3 w-full resize-none border border-line bg-white px-4 py-3 text-[15px] outline-none focus:border-evergreen" />
                <button type="submit" className="mt-3 w-full bg-evergreen py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-evergreen-light">Отправить</button>
                <p className="mt-2 text-[11px] text-muted">Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.</p>
              </form>
            }
          </div>
        </section>

        {/* ГДЕ НАС НАЙТИ */}
        <section id="contacts" className="scroll-mt-20 border-t border-line bg-white py-12 lg:scroll-mt-4 lg:py-16">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <p className={eyebrow}>Контакты</p>
            <h2 className={`mt-2 ${sectionTitle}`}>Выставка готовых памятников и офис приёма заказов на Перепечинском кладбище</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="border border-line bg-mist p-6">
                <p className="flex items-center gap-2 text-lg font-bold text-ink"><MapPinIcon aria-hidden="true" className="h-5 w-5 text-gold-dark" />Выставка и производство</p>
                <p className="mt-3 text-[15px] text-ink">Московская область, Перепечинское кладбище — павильоны у въезда.</p>
                <p className="mt-1 text-sm text-muted">Основная точка для розничных клиентов: здесь можно увидеть модели вживую.</p>
                <a href={YANDEX_MAP} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 bg-evergreen px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-evergreen-light">Как проехать <ChevronRightIcon aria-hidden="true" className="h-4 w-4" /></a>
              </div>
              <div className="border border-line bg-mist p-6">
                <p className="flex items-center gap-2 text-lg font-bold text-ink"><StoreIcon aria-hidden="true" className="h-5 w-5 text-gold-dark" />Оптовый склад</p>
                <p className="mt-3 text-[15px] text-ink">Московская область, г. Ногинск, Нижегородская площадь.</p>
                <p className="mt-1 text-sm text-muted">Большой склад готовой продукции. Визит строго по звонку.</p>
                <a href="tel:+79857601022" className="mt-4 inline-flex items-center gap-1.5 bg-evergreen px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-evergreen-light"><PhoneIcon aria-hidden="true" className="h-4 w-4" />Позвонить заранее</a>
              </div>
            </div>

            <MovedNotice />

            <div className="mt-6 overflow-hidden rounded-md border border-line">
              <iframe src={YANDEX_MAP_WIDGET} title="Поклон на Яндекс Картах — Перепечинское кладбище" loading="lazy" className="block h-72 w-full border-0" />
            </div>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-semibold text-ink">
              <a href="tel:+79857601022" className="flex items-center gap-2"><PhoneIcon aria-hidden="true" className="h-4 w-4 text-gold-dark" />+7 (985) 760-10-22</a>
              <a href="tel:+79165672233" className="flex items-center gap-2"><PhoneIcon aria-hidden="true" className="h-4 w-4 text-gold-dark" />+7 (916) 567-22-33</a>
              <span className="flex items-center gap-2"><MessageCircleIcon aria-hidden="true" className="h-4 w-4 text-gold-dark" /><a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram</a> · <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a></span>
              <a href="mailto:info@poklon.ru" className="flex items-center gap-2"><MailIcon aria-hidden="true" className="h-4 w-4 text-gold-dark" />info@poklon.ru</a>
            </div>
          </div>
        </section>
      </main>

      {/* ПОДВАЛ */}
      <footer className="hidden border-t border-line bg-mist lg:block">
        <div className="mx-auto grid max-w-site gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="font-logo text-3xl font-bold text-evergreen">POKLON.RU</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.3em] text-ink">Гранитная мастерская с 2003 г.</p>
          </div>
          <div className="space-y-1 text-sm text-ink">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">Контакты</p>
            <p><a href="tel:+79857601022">+7 (985) 760-10-22</a></p>
            <p><a href="tel:+79165672233">+7 (916) 567-22-33</a></p>
            <p><a href="mailto:info@poklon.ru">info@poklon.ru</a></p>
            <p><a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram</a> · <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a></p>
          </div>
          <div className="space-y-1 text-sm text-ink">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">Адреса</p>
            <p>{ADDRESS_LINES.join(" ")}</p>
            <p>Склад: г. Ногинск, Нижегородская пл. (по звонку)</p>
            <p className="text-muted">Химкинское кладбище — точка переехала в Перепечино</p>
          </div>
          <div className="space-y-1 text-sm text-ink">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">Разделы</p>
            {MENU.map((item) => <p key={item.label}><a href={item.href} className="hover:text-evergreen">{item.label}</a></p>)}
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto max-w-site px-4 py-5 text-xs text-muted sm:px-6 lg:px-8">© 2026 POKLON.RU</div>
        </div>
      </footer>

      {/* Плавающая кнопка звонка — только компьютер, одна, зелёная, 40px */}
      <a
        href="tel:+79857601022"
        aria-label="Позвонить: +7 (985) 760-10-22"
        className="fixed bottom-6 right-6 z-40 hidden h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg lg:flex">
        
        <PhoneIcon aria-hidden="true" className="h-4 w-4" />
      </a>

      {/* ОКНО БЫСТРОЙ ЗАЯВКИ — открывается кнопкой «Узнать стоимость» */}
      {quickItem &&
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4" onClick={() => setQuickItem(null)}>
          <div
          role="dialog"
          aria-modal="true"
          aria-label="Узнать стоимость"
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm rounded-md border-t-4 border-gold bg-white p-6 shadow-2xl">
          
            <button type="button" aria-label="Закрыть" onClick={() => setQuickItem(null)} className="absolute right-2 top-2 grid h-10 w-10 place-items-center text-muted hover:text-ink">
              <XIcon aria-hidden="true" className="h-5 w-5" />
            </button>
            {quickSent ?
          <div className="py-4 text-center" role="status">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-evergreen text-white"><CheckIcon aria-hidden="true" className="h-5 w-5" /></span>
                <p className="mt-4 text-lg font-bold text-ink">Заявка отправлена</p>
                <p className="mt-1 text-sm text-muted">Перезвоним и назовём стоимость.</p>
              </div> :

          <form onSubmit={submitQuick}>
                <p className="pr-8 text-lg font-bold text-ink">Узнать стоимость</p>
                <p className="mt-1 text-sm text-muted">{quickItem}</p>
                <input required autoFocus name="name" autoComplete="name" placeholder="Ваше имя" aria-label="Ваше имя" className="mt-4 w-full border border-line px-4 py-3 text-[15px] outline-none focus:border-evergreen" />
                <input required name="phone" type="tel" autoComplete="tel" placeholder="Телефон" aria-label="Телефон" className="mt-3 w-full border border-line px-4 py-3 text-[15px] outline-none focus:border-evergreen" />
                <button type="submit" className="mt-4 w-full bg-evergreen py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-evergreen-light">Отправить</button>
                <p className="mt-2 text-[11px] text-muted">Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.</p>
              </form>
          }
          </div>
        </div>
      }
    </div>);

}