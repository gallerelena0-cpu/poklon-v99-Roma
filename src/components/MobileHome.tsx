import React, { useEffect, useState } from "react";
import { MobileHeader } from "./MobileExtras";
import { CatalogHome, CatalogPages, useCatalogRoute } from "./mobileCatalog";
import {
  M_ICONS, slugify, CemeteryPicker, MobileCatalog, INFO_MENUS, POPULAR_CEMETERIES,
  WORKS2, ADVANTAGES, PRODUCTION_VIDEO_URL, WAREHOUSE_PHOTO } from
"./mobileData";
import { GRANITE_GROUPS } from "./graniteGroups";
import type { MenuKey } from "./mobileData";
import { INFO_PAGES, InfoLinks } from "./infoPages";
import { AboutCompany } from "./aboutCompany";

// ======================================================================
// МОБИЛЬНАЯ ГЛАВНАЯ POKLON.RU (экраны до 1024px) — по коду Лены (полная версия).
// Разметка здесь; списки и тексты — в файле mobileData.tsx.
// Ширины только 100% / проценты, горизонтальной прокрутки нет.
// ======================================================================

const YANDEX_MAP = "https://yandex.ru/maps/org/poklon/80546272901";
// Встроенная карта: точка «Поклон» (Перепечинское кладбище, г. о. Химки) — координаты и id организации с Яндекс Карт
const YANDEX_MAP_WIDGET = "https://yandex.ru/map-widget/v1/?ll=37.341578%2C56.018990&mode=search&oid=80546272901&ol=biz&z=15";
const WHATSAPP = "https://wa.me/79857601022";
const TELEGRAM = "https://t.me/+79857601022";
const PHONES = [
{ tel: "+79857601022", text: "+7 (985) 760-10-22" },
{ tel: "+79165672233", text: "+7 (916) 567-22-33" }];

// Данные с Яндекс Карт (проверено 08.10.2026). Когда цифры изменятся — поправить здесь.
const YANDEX_RATING = "5,0";
const YANDEX_REVIEWS = "39 отзывов";

// ======================================================================
// НОВЫЙ ДИЗАЙН МОБИЛЬНОЙ ГЛАВНОЙ (по коду Лены, недостающие блоки дописаны в том же стиле)
// ======================================================================

// Иконки в стиле Font Awesome, нарисованные прямо в коде (ничего не нужно подключать)
function Ico({ d, className = "h-4 w-4", fill = false }: {d: string;className?: string;fill?: boolean;}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>);

}
const I = {
  down: "M6 9l6 6 6-6",
  bars: "M4 6h16M4 12h16M4 18h16",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  heart: "M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z",
  image: "M4 5h16v14H4zM8.5 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM20 16l-5-5-9 8",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  play: "M8 5v14l11-7z",
  phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  close: "M6 6l12 12M18 6L6 18",
  whatsapp: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.4c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1a13 13 0 0 1-1.4-.5 10.8 10.8 0 0 1-4.1-3.7c-.3-.4-.9-1.3-.9-2.4 0-1.2.6-1.7.8-2 .2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.1-.3.3-.1.5.2.3.7 1.1 1.4 1.8 1 .9 1.8 1.1 2 1.3.3.1.4.1.6-.1l.8-.9c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.5.3 0 .2 0 .6-.2 1.1z",
  telegram: "M21.5 4.5L2.9 11.7c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.8.8s.6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.5zM9.5 14.6l-.4 4 -1.4-4.5 9.9-6.3z"
};

const I2 = {
  caret: "M7 10l5 5 5-5z",
  pin: "M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21zm0-8.7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  star: "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
};


const CARD = "rounded-2xl border border-slate-200 bg-white shadow-sm";

function FavButton({ on, toggle, label, big = false }: {on: boolean;toggle: () => void;label: string;big?: boolean;}) {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? `Убрать из избранного: ${label}` : `В избранное: ${label}`}
      className={`absolute grid place-items-center rounded-full transition ${big ? "right-3 top-3 h-9 w-9 bg-white/80 shadow-sm" : "right-2 top-2 h-7 w-7"} ${on ? "bg-red-50 text-red-500" : big ? "text-slate-700" : "bg-slate-50 text-slate-400"}`}>
      
      <Ico d={I.heart} fill={on} className={big ? "h-4 w-4" : "h-3.5 w-3.5"} />
    </button>);

}

export function MobileHome({ onHome }: {onHome?: () => void;}) {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [allCem, setAllCem] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [folders, setFolders] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [fav, setFav] = useState<string[]>([]);
  const [granite, setGranite] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const route = useCatalogRoute(); // страницы каталога: #/katalog/...
  const toggleFav = (k: string) => setFav((l) => l.includes(k) ? l.filter((x) => x !== k) : [...l, k]);
  const toggleFolder = (t: string) => setFolders((l) => l.includes(t) ? l.filter((x) => x !== t) : [...l, t]);
  const toggleMenu = (k: MenuKey) => {setAllCem(false);setOpen((cur) => cur === k ? null : k);};

  // Заявка уходит в WhatsApp с уже вписанными именем и телефоном — так она точно дойдёт до мастерской
  const sendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Здравствуйте! Прошу рассчитать стоимость памятника.\nИмя: ${name}\nТелефон: ${phone}`;
    window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  // Пока открыто меню каталога или поиск — страница под ним не прокручивается; Esc закрывает
  useEffect(() => {
    if (!menuOpen && !searchOpen && granite === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {if (e.key === "Escape") {setMenuOpen(false);setSearchOpen(false);setGranite(null);}};
    window.addEventListener("keydown", onKey);
    return () => {document.body.style.overflow = "";window.removeEventListener("keydown", onKey);};
  }, [menuOpen, searchOpen, granite]);

  const current = INFO_MENUS.find((m) => m.key === open);
  const g = granite === null ? null : GRANITE_GROUPS.flatMap((x) => x.items).find((x) => x.name === granite) || null;

  return (
    <div className="w-full max-w-full overflow-x-clip bg-slate-50 pb-24 font-sans text-slate-800 antialiased lg:hidden">
      {/* 1. ПОЛОСА РЕЙТИНГА И ШАПКА С КАРТИНКОЙ (файл MobileExtras.tsx) */}
      <MobileHeader onHome={onHome} />

      {/* 2. ИНФО-ПОЛОСА: остаётся вверху при прокрутке; список раскрывается под полосой на всю ширину */}
      <nav aria-label="Информация" className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        {/* Лента разбита на 5 блоков; жирный шрифт и стрелочка — видно, что пункт раскрывается */}
        <div className="grid w-full grid-cols-5 divide-x divide-slate-200 text-[clamp(11px,3.4vw,15px)]">
          {INFO_MENUS.map((m) =>
          <button
            key={m.key}
            type="button"
            aria-expanded={open === m.key}
            aria-controls="info-panel"
            onClick={() => toggleMenu(m.key)}
            className={`flex min-w-0 flex-col items-center justify-center px-0.5 pb-1.5 pt-2.5 font-bold leading-none text-slate-900 ${open === m.key ? "bg-slate-100" : ""}`}>
            
              <span className="whitespace-nowrap">{m.label}</span>
              <Ico d={I.down} className={`mt-1 h-3.5 w-3.5 shrink-0 text-gold-dark transition-transform ${open === m.key ? "rotate-180" : ""}`} />
            </button>
          )}
        </div>
        {current &&
        <div id="info-panel" className="max-h-[70vh] overflow-y-auto border-t border-slate-100 bg-white py-2 shadow-xl">
            {/* Если для раздела есть текст (файл infoPages.tsx) — показываем его, иначе список ссылок */}
            {current.key !== "cemetery" && INFO_PAGES[current.key] && <div className="px-4 py-2">{INFO_PAGES[current.key]}</div>}
            {current.key !== "cemetery" && !INFO_PAGES[current.key] &&
          <InfoLinks section={current.label} links={current.links} slugify={slugify} />}
            {current.key === "cemetery" && !allCem &&
          <>
                <div className="px-4 py-1.5 text-[11px] font-bold uppercase text-slate-400">Популярные кладбища</div>
                {POPULAR_CEMETERIES.map((c) =>
            <a key={c} href={`/kladbishche/${slugify(c)}/`} className="block px-4 py-2.5 text-sm text-slate-700 active:bg-slate-50">{c} кладбище</a>
            )}
                <button type="button" onClick={() => setAllCem(true)} className="mt-1 block w-full border-t border-slate-100 px-4 pb-2 pt-3 text-left text-sm font-medium text-blue-600">
                  Все кладбища Москвы и МО →
                </button>
              </>
          }
            {current.key === "cemetery" && allCem &&
          <div className="px-4 py-1">
                <CemeteryPicker />
              </div>
          }
          </div>
        }
      </nav>

      {/* СТРОКА КАТАЛОГА С ТРЕМЯ ПОЛОСКАМИ */}
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-sm">
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Открыть каталог" aria-controls="mobile-drawer" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)} className="grid h-10 w-10 place-items-center text-slate-700">
              <Ico d={I.bars} className="h-5 w-5" />
            </button>
          </div>
          <button type="button" onClick={() => setSearchOpen(true)} className="flex shrink-0 items-center gap-2 rounded-lg bg-evergreen px-4 py-2 text-sm font-medium text-white">
            <Ico d={I.search} className="h-4 w-4" /> Найти
          </button>
        </div>
      </div>

      <main className="space-y-8 px-4 py-6">
        {/* Открыт раздел или форма каталога — показываем её страницу (файл mobileCatalog.tsx) */}
        {route.cat ? <CatalogPages route={route} fav={fav} toggleFav={toggleFav} /> : <>
        {/* КАТАЛОГ: 5 ключевых разделов, по нажатию — страница раздела */}
        <section id="n-models" aria-labelledby="n-models-h" className="scroll-mt-20 space-y-4">
          <h2 id="n-models-h" className="text-center text-2xl font-extrabold tracking-tight text-slate-900">Каталог</h2>
          <CatalogHome />
        </section>

        {/* НЕ НАШЛИ? — плашка про индивидуальные заказы: текст переносится целиком, кнопки связи под ним */}
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
          <div>
            <h3 className="text-[16px] font-bold leading-snug text-slate-900">Не нашли то, что искали?</h3>
            <p className="mt-1 break-words text-[14px] leading-snug text-slate-600">Изготовим памятник по вашему эскизу, фото или индивидуальному проекту.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Написать в WhatsApp" className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white"><Ico d={I.whatsapp} fill className="h-5 w-5" /></a>
            <a href={TELEGRAM} target="_blank" rel="noreferrer" aria-label="Написать в Telegram" className="grid h-9 w-9 place-items-center rounded-full bg-sky-500 text-white"><Ico d={I.telegram} fill className="h-4 w-4" /></a>
            <a href="mailto:info@poklon.ru" aria-label="Написать на почту" className="grid h-9 w-9 place-items-center rounded-full bg-slate-700 text-white"><Ico d={I.mail} className="h-4 w-4" /></a>
          </div>
        </section>

        {/* ФОТО РАБОТ */}
        <section aria-labelledby="n-works" className="space-y-4">
          <h2 id="n-works" className="text-center text-2xl font-extrabold tracking-tight text-slate-900">Наши работы</h2>
          <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
            {WORKS2.map((w, i) => {
                const key = `work-${i}`;
                return (
                  <li key={i} className={`flex flex-col overflow-hidden ${CARD}`}>
                  <div className="relative grid h-64 place-items-center bg-slate-200 text-slate-400">
                    {w.photo ? <img src={w.photo} alt={w.place || "Установленный памятник"} className="absolute inset-0 h-full w-full object-cover" loading="lazy" /> : <Ico d={I.image} className="h-8 w-8" />}
                    <FavButton big on={fav.includes(key)} toggle={() => toggleFav(key)} label={w.place || `Работа ${i + 1}`} />
                  </div>
                  {/* Пустое поле — сюда вручную вписывается кладбище */}
                  <div className="min-h-[42px] border-t border-slate-100 bg-white p-3 text-center text-xs font-medium text-slate-600">{w.place}</div>
                </li>);

              })}
          </ul>
        </section>

        {/* ОТЗЫВЫ С ЯНДЕКСА (КОМПАКТНО) */}
        <a href={`${YANDEX_MAP}/reviews/`} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <span className="flex items-center gap-3">
            <span className="text-xl font-bold text-slate-900">{YANDEX_RATING}</span>
            <span>
              <span className="flex gap-0.5 text-amber-400" aria-label="Оценка 5 из 5">
                {[0, 1, 2, 3, 4].map((i) => <Ico key={i} d={I2.star} fill className="h-3 w-3" />)}
              </span>
              <span className="block text-[11px] text-slate-500">{YANDEX_REVIEWS} · Яндекс Карты</span>
            </span>
          </span>
          <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">Яндекс Отзывы</span>
        </a>

        {/* НАШИ ПРЕИМУЩЕСТВА */}
        <section aria-labelledby="n-adv" className="space-y-4">
          <h2 id="n-adv" className="text-xl font-bold text-slate-900">Почему мы</h2>
          <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
            {ADVANTAGES.map((a) =>
              <li key={a.title} className={`space-y-2 p-4 ${CARD}`}>
                <span className={`grid h-9 w-9 place-items-center rounded-xl ${a.tone}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">{M_ICONS[a.icon]}</svg>
                </span>
                <h3 className="text-sm font-bold text-slate-900">{a.title}</h3>
                <p className="text-xs text-slate-600">{a.text}</p>
              </li>
              )}
          </ul>
        </section>

        {/* ФОТО ГРАНИТА — компактная сетка по группам цвета (файл graniteGroups.ts); по нажатию — увеличение */}
        <section aria-labelledby="n-granite" className={`space-y-4 p-3 ${CARD}`}>
          <h2 id="n-granite" className="text-center text-2xl font-extrabold tracking-tight text-slate-900">Фото гранита</h2>
          <p className="-mt-2 text-center text-xs text-slate-500">Нажмите на образец, чтобы рассмотреть крупно</p>
          {GRANITE_GROUPS.map((grp) =>
            <div key={grp.title}>
              <h3 className="mb-2 border-l-2 border-gold pl-2 text-[15px] font-bold text-slate-900">{grp.title}</h3>
              <ul className="grid grid-cols-2 gap-2.5 min-[360px]:grid-cols-3">
                {grp.items.map((s) =>
                <li key={s.name} className="min-w-0">
                    <button
                    type="button"
                    onClick={() => setGranite(s.name)}
                    aria-label={`Увеличить: ${s.name}`}
                    className="group block w-full text-center">
                    
                      <span className="relative block aspect-square w-full overflow-hidden rounded-lg border border-slate-200 shadow-sm transition group-active:scale-95">
                        {s.photo ?
                      <img src={s.photo} alt="" loading="lazy" className="h-full w-full object-cover" /> :
                      <span className={`block h-full w-full bg-gradient-to-br ${s.grad}`} />}
                        <span className="absolute bottom-1 right-1 grid h-5 w-5 place-items-center rounded-full bg-white/85 text-slate-700 shadow">
                          <Ico d={I.search} className="h-3 w-3" />
                        </span>
                      </span>
                      <span className="mt-1.5 block break-words text-[12px] font-semibold leading-tight text-slate-800">{s.name}</span>
                    </button>
                  </li>
                )}
              </ul>
            </div>
            )}
        </section>

        {/* О КОМПАНИИ — текст Лены (файл aboutCompany.tsx) */}
        <AboutCompany />

        {/* ПРОИЗВОДСТВО И ГОТОВЫЙ СКЛАД */}
        <section aria-labelledby="n-prod" className={`space-y-4 p-6 ${CARD}`}>
          <h2 id="n-prod" className="text-xl font-bold text-slate-900">Производство и готовый склад</h2>
          <p className="text-xs leading-relaxed text-slate-600">Вся продукция находится на наших площадках, проходит строгий ручной контроль качества и полностью готова к установке.</p>
          <figure className="overflow-hidden rounded-xl border border-slate-200">
            <img src={WAREHOUSE_PHOTO} alt="Склад готовой продукции в городе Ногинск" loading="lazy" className="block w-full" />
          </figure>
          {PRODUCTION_VIDEO_URL ?
            <video controls playsInline preload="metadata" className="block w-full rounded-xl bg-slate-900">
              <source src={PRODUCTION_VIDEO_URL} type="video/mp4" />
            </video> :

            <div aria-disabled="true" className="flex items-center justify-center gap-3 rounded-xl bg-slate-900 px-4 py-3.5 text-center text-sm font-medium text-white opacity-80 shadow-md">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-400 pl-0.5 text-slate-900"><Ico d={I.play} fill className="h-3.5 w-3.5" /></span>
              <span>Видео наших работ из цеха<span className="block text-[11px] font-normal text-slate-300">видео скоро появится</span></span>
            </div>
            }
        </section>

        {/* ФИНАЛ: ВЫСТАВКА НА ПЕРЕПЕЧИНСКОМ КЛАДБИЩЕ, ПОРЯДОК ДЕЙСТВИЙ И ФОРМА */}
        <section aria-labelledby="n-moved" className={`space-y-6 p-6 ${CARD}`}>
          <div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">Важная информация</span>
            <h2 id="n-moved" className="mt-2 text-xl font-bold text-slate-900">Выставка готовых памятников и офис приёма заказов на Перепечинском кладбище</h2>
            {/* Короткая заметка для прежних заказчиков: одна вертикальная полоска слева, мелкий шрифт */}
            <p className="mt-3 border-l-2 border-gold pl-3 text-xs leading-relaxed text-slate-600">
              <span className="font-bold text-slate-800">Нашим заказчикам!</span> Выставка и офис в Химках переехали на Перепечинское кладбище. Телефоны те же.
            </p>
          </div>
          {/* Карта Яндекса с точкой «Поклон» (та же организация, что в отзывах: 5,0 · 39 отзывов) */}
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <iframe src={YANDEX_MAP_WIDGET} title="Поклон на Яндекс Картах — Перепечинское кладбище" loading="lazy" className="block h-56 w-full border-0" />
            <a href={YANDEX_MAP} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 bg-slate-50 py-2.5 text-xs font-semibold text-blue-700">
              <Ico d={I2.pin} fill className="h-4 w-4 text-rose-500" />
              Открыть точку на Яндекс Картах
            </a>
          </div>
          {/* Часы работы, мессенджеры и оптовый склад (данные от Лены, poklon_contacts.md) */}
          <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
            <li><span className="font-bold text-slate-800">Часы работы:</span> ежедневно с 9:00 до 20:00</li>
            <li><span className="font-bold text-slate-800">Мессенджеры:</span> WhatsApp, Telegram и Max — по основным номерам</li>
            <li><span className="font-bold text-slate-800">Оптовый склад готовых памятников:</span> г. Ногинск, Нижегородская площадь. Только опт или розница по предварительному согласованию по телефону.</li>
          </ul>

          <div className="space-y-4 pt-2">
            <h3 className="text-base font-bold text-slate-900">Как сделать заказ (пошагово):</h3>
            {[
              ["Заявка или звонок", "Расскажите, что нужно, или пришлите фото участка."],
              ["Эскиз и смета", "Подберем модель и камень, покажем 3D-эскиз и назовем точную цену."],
              ["Изготовление и установка", "Создаем памятник, бережно доставляем и монтируем на кладбище."]].
              map(([t, d], i) =>
              <div key={t} className="flex items-start gap-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-900 text-xs font-bold text-white">{i + 1}</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t}</h4>
                  <p className="mt-0.5 text-xs text-slate-600">{d}</p>
                </div>
              </div>
              )}
          </div>

          {/* ФОРМА: заявка открывается в WhatsApp с уже вписанными данными */}
          <form onSubmit={sendRequest} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h4 className="text-center text-sm font-bold text-slate-900">Заполните форму для расчета</h4>
            <p className="text-center text-xs text-slate-500">Перезвоним и рассчитаем стоимость</p>
            <input value={name} onChange={(e) => setName(e.target.value)} required type="text" placeholder="Ваше имя" aria-label="Ваше имя" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base outline-none focus:border-blue-600" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required type="tel" placeholder="Телефон" aria-label="Телефон" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base outline-none focus:border-blue-600" />
            <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 text-sm font-medium text-white shadow-sm">Отправить заявку</button>
            <p className="text-center text-[11px] text-slate-400">Заявка откроется в WhatsApp — останется нажать «Отправить»</p>
          </form>
        </section>
        </>}
      </main>

      {/* ПЛАВАЮЩИЕ КНОПКИ (всегда на месте): избранное и одна зелёная кнопка звонка */}
      <div className="fixed bottom-4 right-4 z-40">
      <div className="flex items-center gap-2">
        {fav.length > 0 &&
          <div className="flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-2 text-xs font-medium text-white shadow-lg" aria-label={`В избранном: ${fav.length}`}>
            <Ico d={I.heart} fill className="h-3.5 w-3.5 text-red-500" />
            {fav.length}
          </div>
          }
        <a href={`tel:${PHONES[0].tel}`} aria-label={`Позвонить: ${PHONES[0].text}`} className="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-white shadow-lg">
          <Ico d={I.phone} fill className="h-5 w-5" />
        </a>
      </div>
      </div>

      {/* УВЕЛИЧЕННЫЙ ОБРАЗЕЦ ГРАНИТА */}
      {g &&
      <div role="dialog" aria-modal="true" aria-labelledby="zoom-title" className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4" onClick={() => setGranite(null)}>
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <button type="button" aria-label="Закрыть" onClick={() => setGranite(null)} className="absolute right-2 top-2 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-800 shadow">
              <Ico d={I.close} className="h-5 w-5" />
            </button>
            <div className="aspect-square max-h-[65vh] w-full">
              {g.photo ?
            <img src={g.photo} alt={`Гранит ${g.name} крупно`} className="h-full w-full object-cover" /> :
            <div className={`h-full w-full bg-gradient-to-br ${g.grad}`} />}
            </div>
            <div className="p-4">
              <h3 id="zoom-title" className="text-xl font-extrabold text-slate-900">{g.name}</h3>
              {g.note && <p className="mt-1 text-sm text-slate-600">{g.note}</p>}
              {!g.photo && <p className="mt-2 text-[11px] text-slate-400">Цвет ориентировочный — фото образца будет добавлено</p>}
            </div>
          </div>
        </div>
      }

      {/* ПОИСК */}
      {searchOpen &&
      <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/45 px-3 pt-24" onClick={() => setSearchOpen(false)}>
          <form role="search" action="/search/" method="get" onClick={(e) => e.stopPropagation()} className="flex w-full max-w-md gap-2 rounded-xl bg-white p-3 shadow-2xl">
            <input name="q" type="search" required autoFocus placeholder="Артикул или название" aria-label="Артикул или название" className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-base outline-none focus:border-blue-600" />
            <button type="submit" className="shrink-0 rounded-lg bg-evergreen px-4 text-sm font-medium text-white">Найти</button>
          </form>
        </div>
      }

      {/* БОКОВОЕ МЕНЮ КАТАЛОГА (аккордеон), открывается по ☰ */}
      <div className={`fixed inset-0 z-50 ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
        <div onClick={() => setMenuOpen(false)} className={`absolute inset-0 bg-black/45 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`} />
        <aside id="mobile-drawer" aria-label="Каталог" className={`absolute inset-y-0 left-0 flex w-[88%] max-w-[380px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 pl-4 pr-2">
            <span className="text-lg font-bold text-slate-900">Каталог</span>
            <button type="button" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)} className="grid h-11 w-11 place-items-center text-slate-700">
              <Ico d={I.close} className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Разделы каталога" className="flex-1 overflow-y-auto pb-6">
            <MobileCatalog open={folders} toggle={toggleFolder} />
          </nav>
        </aside>
      </div>
    </div>);

}