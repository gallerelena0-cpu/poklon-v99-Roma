import React, { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

// ======================================================================
// ДАННЫЕ МОБИЛЬНОЙ ГЛАВНОЙ: каталог (меню ☰), кладбища, иконки, пункты ленты,
// «Почему мы», образцы гранита. Тексты и списки правятся здесь.
// ======================================================================

// ---------- Каталог (боковое меню и иконки разделов) ----------
// folder — раскрывается (📁), link — прямая ссылка (📎), group — подпись раздела.
export type MobileCat =
{kind: "folder";title: string;icon: keyof typeof M_ICONS;items: string[];} |
{kind: "link";title: string;} |
{kind: "group";title: string;};

export const M_CATALOG: MobileCat[] = [
// Главные разделы — в том же порядке, что и карточки на главной
{ kind: "group", title: "Основные разделы" },
{ kind: "folder", title: "Вертикальные памятники", icon: "vertical", items: ["Вертикальные памятники без цветника", "Вертикальные памятники с цветником"] },
{ kind: "folder", title: "Горизонтальные памятники", icon: "horizontal", items: ["Горизонтальные памятники без цветника", "Горизонтальные памятники с цветником", "Элитные горизонтальные памятники с длинной подставкой"] },
...["Двойные (семейные) памятники", "Мемориальные комплексы", "Памятники из цветных гранитов", "Памятники в виде креста", "Эксклюзивные арки", "Церквушки и часовни"].map((title): MobileCat => ({ kind: "link", title })),
{ kind: "folder", title: "Гранитные аксессуары", icon: "vase", items: ["Книги гранитные", "Вазы и лампады", "Рамки и гранитные шары", "Литьевые голуби / ангелочки / цветы", "Гранитные погоны со звездами", "Мячи из гранита", "Колонны", "Надгробные полочки", "Столики и скамейки"] },
// Все остальные категории — только здесь, на главной их нет
{ kind: "group", title: "Все категории" },
{ kind: "folder", title: "Недорогие памятники", icon: "coin", items: ["Недорогие памятники без цветника", "Недорогие памятники с цветником"] },
{ kind: "link", title: "Фигурные памятники" },
{ kind: "folder", title: "Резные памятники", icon: "flower", items: ["Памятники с розами", "Памятники с цветами", "Памятники с березой", "Памятники с сердцем", "Памятники со скорбящей", "Памятники с ангелом", "Памятники со свечой", "Памятники с голубем", "Памятники с крестом"] },
{ kind: "folder", title: "Оформление", icon: "pen", items: ["3D моделирование. Дизайн-проект", "Гравировка портретов, цветов и букв", "Накладные буквы (нержавейка, нитрид титана, Caggiati)", "Портрет на фотокерамике", "Портрет на стекле"] },
// «Мужские памятники» и «Женские памятники» убраны по ТЗ — сразу конкретные пункты
{ kind: "folder", title: "Памятники кому", icon: "person", items: ["Памятник отцу", "Памятник для мамы", "Памятник сыну", "Памятник для дочери", "Памятник для бабушки", "Памятник для молодого человека", "Памятник для девушки", "Памятники родителям", "Памятники военным"] },
...[
"Детские памятники", "Памятники в виде книги", "Памятники в виде сердца", "Памятники в виде ангелов", "Памятники в виде скалы",
"Памятники со стеклом", "Комбинированные памятники", "Двойной мемориал с крестом", "Премиум памятники",
"Статусные памятники профессорам и руководителям", "Гранитные цоколя",
"Гранитные таблички на колумбарий", "Памятники животным"].
map((title): MobileCat => ({ kind: "link", title })),
{ kind: "folder", title: "По конфессиям", icon: "cross", items: ["Православные памятники", "Армянские памятники", "Мусульманские памятники", "Еврейские памятники", "Корейские памятники"] },
{ kind: "folder", title: "Ограды из металла", icon: "fence", items: ["Ограды железные", "Комбинированные ограды"] },
{ kind: "group", title: "Граниты по месторождениям" },
{ kind: "folder", title: "Отечественные граниты", icon: "stone", items: ["Черный гранит (Габбро-диабаз)", "Коричневый гранит (Дымовский)", "Светлый гранит (Мансуровский)", "Серый гранит (Куру Grey, сибирский)", "Красный гранит (Винга, Лезниковский)", "Зеленый гранит (Балтик грин, Балтийский)", "Серый гранит мерцающий (Блю перл)", "Темно-синий гранит мерцающий (Лабрадорит)", "Черный мерцающий (Хакасельский)"] },
{ kind: "folder", title: "Импортные граниты", icon: "stone", items: ["Светлый гранит (G614)", "Голубой гранит (Багама блю)", "Зеленый гранит (Эвен грин, Чайна грин)", "Красный гранит (Империал рэд, Романтик рэд)", "Мультицветной гранит (Аврора индиан)", "Коричневый гранит (Tan Brown)", "Глубокий черный гранит (Абсолют блэк)", "Мерцающий черный гранит (Блэк гэлакси)"] },
// Благоустройство — не в каталоге памятников, а отдельно, вместе с услугами
{ kind: "group", title: "Услуги и благоустройство" },
{ kind: "folder", title: "Услуги", icon: "tools", items: ["Демонтаж старых памятников", "Утилизация", "Доставка", "Планировка участка", "Установка гранитных изделий", "Переустановка существующих старых памятников на единую подушку", "Добивка букв на кладбище", "Демонтаж и монтаж железной ограды в ж/б цоколь", "Покраска оград", "Облицовка плиткой"] },
{ kind: "folder", title: "Благоустройство участка", icon: "leaf", items: ["Цоколь бетонный", "Склеп бетонный", "Искусственная трава", "Мраморная крошка (белая, голубая Уфалей)", "Тротуарная плитка", "Гранитная плитка"] }];


// ---------- Алфавитный список кладбищ (SEO) ----------
export const CEMETERIES: [string, string[]][] = [
["А", ["Алабушевское (Зеленоград)", "Алексеевское", "Алтуфьевское", "Анкудиново", "Армянское"]],
["Б", ["Бабушкинское", "Баковское (Одинцово)", "Балобановское", "Безбожное", "Богородское (Ногинский р-н)", "Борисовское", "Бусиновское", "Бутовское"]],
["В", ["Ваганьковское", "Введенское (Немецкое)", "Вешняковское", "Видновское (Видное)", "Владыкинское", "Волковское (Мытищи)", "Востряковское (Центральное, Южное)"]],
["Г", ["Головинское", "Гольяновское", "Горкинское"]],
["Д", ["Даниловское (Центральное, Мусульманское)", "Дементьевское (Раменское)", "Долгопрудненское (Долгопрудный)", "Домодедовское (городской округ Домодедово)", "Донское (Новое и Старое)"]],
["З", ["Захарьинское", "Зеленоградское (Центральное и Северное в Зеленограде)"]],
["И", ["Ивановское", "Измайловское"]],
["К", ["Калитниковское", "Капотнинское", "Качаловское", "Клязьменское (Химки)", "Котляковское", "Кузьминское", "Кунцевское"]],
["Л", ["Леоновское", "Лианозовское", "Люблинское", "Люберецкое (Люберцы)"]],
["М", ["Машкинское (Химки)", "Медведковское", "Митинское"]],
["Н", ["Николо-Архангельское (Балашиха)", "Никольское", "Ново-Богородское", "Новодевичье", "Новолужинское (Химки)", "Новосходненское"]],
["О", ["Ореховское", "Орловское", "Останкинское"]],
["П", ["Перепечинское (г. о. Химки)", "Перовское", "Покровское", "Преображенское", "Пятницкое"]],
["Р", ["Раевское", "Ракитки (Новая Москва)", "Рогожское", "Рождественское", "Рублевское"]],
["С", ["Савёловское", "Старо-Марковское", "Старо-Покровское"]],
["Т", ["Троекуровское", "Троице-Лыковское"]],
["Х", ["Химкинское (Химки)", "Хованское (Центральное, Северное, Западное)"]],
["Ч", ["Черкизовское", "Черневское"]],
["Щ", ["Щербинское (Центральное и Южное, Подольск / Щербинка)"]],
["Я", ["Ясеневское", "Ястребковское"]]];


// Транслитерация для адресов страниц (/katalog/…, /kladbishche/…)
export const TR: Record<string, string> = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya" };
export const slugify = (s: string) =>
s.toLowerCase().replace(/\(.*?\)/g, "").split("").map((c) => TR[c] ?? c).join("").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Контурные иконки
export const M_ICONS = {
  coin: <><circle cx="12" cy="12" r="8.5" /><path d="M10 7.5h3.2a2.3 2.3 0 0 1 0 4.6H10V7.5zm0 4.6v4.4M8.5 14.5h4.5" /></>,
  vertical: <><path d="M8 20V7a4 4 0 0 1 8 0v13" /><path d="M5.5 20h13" /></>,
  horizontal: <><path d="M4 18v-5c0-2 3.5-3.5 8-3.5s8 1.5 8 3.5v5" /><path d="M2.5 18h19" /></>,
  flower: <><circle cx="12" cy="8.5" r="2.5" /><path d="M12 11v10M12 16c-2.5 0-4-1.6-4-1.6s1.5-1.4 4-.8m0 2.4c2.5 0 4-1.6 4-1.6s-1.5-1.4-4-.8" /></>,
  pen: <><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19l-4 1z" /><path d="M14.5 6.5l3 3" /></>,
  person: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
  vase: <><path d="M9 3.5h6M10 3.5c0 2-3 3.5-3 8 0 4 2 7 5 8.5 3-1.5 5-4.5 5-8.5 0-4.5-3-6-3-8" /><path d="M8 20.5h8" /></>,
  cross: <><path d="M12 3v18M7.5 8h9M8 21h8" /></>,
  fence: <><path d="M5 20V7l1.5-2L8 7v13M11 20V7l1.5-2L14 7v13M17 20V7l1.5-2L20 7v13M3.5 10.5h18M3.5 16h18" /></>,
  leaf: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l8-8" /></>,
  stone: <><path d="M4 15l3-8 6-3 7 5-2 9-9 2z" /><path d="M7 7l3 6 8-4M10 13l-1 7" /></>,
  tools: <><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.7-5.7a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5z" /></>,
  // для «Почему мы»
  talk: <><path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3.5V15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12" /></>,
  heart: <><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" /></>,
  tag: <><path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9z" /><circle cx="8" cy="8" r="1.5" /></>,
  truck: <><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z" /><circle cx="6.5" cy="17" r="1.8" /><circle cx="17" cy="17" r="1.8" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  gem: <><path d="M7 4h10l4 5-9 11L3 9z" /><path d="M3 9h18M9.5 4L8 9l4 11 4-11-1.5-5" /></>,
  doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  shield: <><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></>,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" /></>
};
export type IconName = keyof typeof M_ICONS;
export function MIcon({ name, className = "h-6 w-6" }: {name: IconName;className?: string;}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0 text-evergreen`} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      {M_ICONS[name]}
    </svg>);

}

// Выбор кладбища: поиск по названию и переход по буквам
export function CemeteryPicker() {
  const [q, setQ] = useState("");
  const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е");
  const groups = CEMETERIES.map(([L, names]) => [L, names.filter((n) => norm(n).includes(norm(q.trim())))] as [string, string[]]).filter(([, n]) => n.length);
  return (
    <div className="w-full">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Начните вводить название кладбища"
        aria-label="Поиск кладбища"
        className="h-11 w-full rounded-lg border border-line px-3 text-base text-ink outline-none focus:border-evergreen" />
      
      <nav aria-label="Буквы" className="mt-2 flex flex-wrap gap-1">
        {CEMETERIES.map(([L]) =>
        <a key={L} href={`#cem-${L}`} onClick={(e) => {e.preventDefault();document.getElementById(`cem-${L}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });}} className="grid h-8 min-w-[30px] place-items-center rounded-md bg-mist text-[13px] font-semibold text-evergreen">
            {L}
          </a>
        )}
      </nav>
      <ul className="mt-1 max-h-[50vh] overflow-y-auto">
        {groups.map(([L, names]) =>
        <li key={L} id={`cem-${L}`} className="flex gap-3 border-b border-mist py-2">
            <span className="w-5 shrink-0 font-logo text-lg font-bold text-gold-dark">{L}</span>
            <ul className="min-w-0 flex-1">
              {names.map((n) => {
              const m = n.match(/^(.*?)\s*\((.*)\)$/);
              const name = m ? m[1] : n;
              const label = /(ое|ье)$/.test(name) ? `${name} кладбище` : name;
              return (
                <li key={n}>
                    <a href={`/kladbishche/${slugify(name)}/`} className="block py-1.5 text-sm text-ink">
                      {label}
                      {m && <span className="text-xs text-muted"> {m[2]}</span>}
                    </a>
                  </li>);

            })}
            </ul>
          </li>
        )}
      </ul>
      {groups.length === 0 && <p className="py-3 text-sm text-muted">Ничего не найдено. Позвоните нам — устанавливаем памятники на всех кладбищах Москвы и области.</p>}
    </div>);

}

// Плавное раскрытие (grid-rows 0fr → 1fr)
export function Collapse({ open, id, children }: {open: boolean;id: string;children: React.ReactNode;}) {
  return (
    <div id={id} className={`grid w-full transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
      <div className="min-w-0 overflow-hidden">{children}</div>
    </div>);

}

// Аккордеон каталога в боковом меню
export function MobileCatalog({ open, toggle }: {open: string[];toggle: (t: string) => void;}) {
  return (
    <ul className="py-1.5">
      {M_CATALOG.map((c) => {
        if (c.kind === "group") {
          return <li key={c.title} className="px-4 pb-1.5 pt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">{c.title}</li>;
        }
        if (c.kind === "link") {
          return (
            <li key={c.title}>
              <a href={`/katalog/${slugify(c.title)}/`} className="flex min-h-[48px] items-center border-b border-mist py-2.5 pl-[52px] pr-4 text-[15px] text-ink active:bg-mist">
                {c.title}
              </a>
            </li>);

        }
        const isOpen = open.includes(c.title);
        const id = `mcat-${slugify(c.title)}`;
        return (
          <li key={c.title}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => toggle(c.title)}
              className={`flex min-h-[48px] w-full items-center gap-3 border-b border-mist px-4 py-2.5 text-left text-[15px] font-medium ${isOpen ? "bg-mist text-evergreen" : "text-ink"}`}>
              
              <MIcon name={c.icon} />
              <span className="min-w-0 flex-1">{c.title}</span>
              <ChevronDownIcon aria-hidden="true" className={`h-[18px] w-[18px] shrink-0 text-gold-dark transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <Collapse open={isOpen} id={id}>
              <ul>
                {c.items.map((it) =>
                <li key={it}>
                    <a href={`/katalog/${slugify(it)}/`} tabIndex={isOpen ? 0 : -1} className="block border-b border-mist py-2.5 pl-[52px] pr-4 text-sm text-muted active:bg-mist active:text-evergreen">
                      {it}
                    </a>
                  </li>
                )}
              </ul>
            </Collapse>
          </li>);

      })}
    </ul>);

}


// Пункты инфо-полосы: в каждом короткий список (тексты без непроверенных цифр)
export type MenuKey = "guarantee" | "payment" | "delivery" | "install" | "cemetery";
export const INFO_MENUS: {key: MenuKey;label: string;links: string[];}[] = [
{ key: "guarantee", label: "Гарантии", links: ["Гарантия на гранит", "Гарантия на установку", "Договор и сертификаты"] },
{ key: "payment", label: "Оплата", links: ["Договор", "Оплата и этапы", "Гибкий финансовый подход"] },
{ key: "delivery", label: "Доставка", links: ["Доставка по Москве и МО", "Самовывоз со склада", "Тарифы и сроки"] },
{ key: "install", label: "Установка", links: ["Бетонирование площадки"] },
{ key: "cemetery", label: "Кладбище", links: [] }];

export const POPULAR_CEMETERIES = ["Троекуровское", "Хованское", "Митинское", "Домодедовское", "Николо-Архангельское", "Введенское", "Зеленоградское", "Андреевское"];

// Наши работы: photo — ссылка на фото, place — кладбище (вписать вручную)
export const WORKS2: {photo?: string;place: string;}[] = [
{ photo: "/1794396925287.jpg", place: "" },
{ place: "" }];

// Фото склада готовой продукции (г. Ногинск) — для раздела «Производство и готовый склад»
export const WAREHOUSE_PHOTO = "/magnific_img1-img2_TdSRl3QVNR.png";
export const ADVANTAGES: {icon: IconName;tone: string;title: string;text: string;}[] = [
{ icon: "clock", tone: "bg-blue-50 text-blue-600", title: "Более 23 лет на рынке (с 2003 года)", text: "Накопили колоссальный опыт и досконально знаем специфику каждого кладбища в Москве и Московской области." },
{ icon: "gem", tone: "bg-amber-50 text-amber-600", title: "Шикарная заводская полировка и чёткость геометрии", text: "Весь камень проходит строжайший контроль качества." },
{ icon: "doc", tone: "bg-slate-100 text-slate-700", title: "Помощь при оформлении", text: "Берем на себя все трудности и вопросы при взаимодействии и оформлении документов с администрацией кладбищ." },
{ icon: "shield", tone: "bg-emerald-50 text-emerald-600", title: "Гарантийные обязательства", text: "Несем полную ответственность и предоставляем официальные гарантии на все виды гранита и монтажные работы." },
{ icon: "award", tone: "bg-rose-50 text-rose-600", title: "Первые на рынке цветного гранита", text: "Стояли у истоков поставок эксклюзивных цветных пород в Россию, обладая уникальным опытом логистики и отбора сырья, о котором конкуренты знают только в теории." },
{ icon: "globe", tone: "bg-indigo-50 text-indigo-600", title: "Собственные контракты с карьерами", text: "Прямые поставки с мировых карьеров позволяют держать стабильные цены и гарантировать бесперебойный складской запас редких пород." }];

// Образцы гранита: только названия пород, цвет образца — условный (до настоящих фото)
export const GRANITES: {name: string;grad: string;}[] = [
{ name: "Габбро-диабаз", grad: "from-neutral-800 to-black" },
{ name: "Дымовский", grad: "from-[#7a4a3a] to-[#3f241b]" },
{ name: "Мансуровский", grad: "from-[#dcd6d0] to-[#ada39b]" },
{ name: "Покостовский", grad: "from-[#a3a3a0] to-[#6b6b68]" },
{ name: "Kuru Grey / Сибирский", grad: "from-[#808285] to-[#4c4e51]" },
{ name: "Мрамор Коелга", grad: "from-[#f6f4f0] to-[#d6d2ca]" },
{ name: "Лабрадорит", grad: "from-[#1c2533] via-[#3e6080] to-[#0f141c]" },
{ name: "Baltic Green", grad: "from-[#34503f] to-[#14231a]" },
{ name: "Blue Pearl", grad: "from-[#5e7389] to-[#283340]" },
{ name: "Absolute Black", grad: "from-[#1c1c1c] to-black" },
{ name: "Bahama Blue", grad: "from-[#93a9bb] to-[#4b6276]" },
{ name: "Aurora Indian", grad: "from-[#8b4a50] via-[#5c4b53] to-[#29292d]" },
{ name: "G614", grad: "from-[#dad4ce] to-[#a8a099]" },
{ name: "Tan Brown", grad: "from-[#5c3b2a] to-[#2a1810]" },
{ name: "Romantic Red", grad: "from-[#a0503f] to-[#5b2a20]" },
{ name: "Лезниковский", grad: "from-[#a85d4c] to-[#6c3a2f]" },
{ name: "Imperial Red", grad: "from-[#9e2b2b] to-[#561313]" }];

export const PRODUCTION_VIDEO_URL = "/\u0432\u0438\u0434\u0435\u043E \u0441 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430.mp4";