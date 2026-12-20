import React from "react";

// «Наша история на выставках» — 8 фото Лены (подборка istoriya_bogache), слайдер пальцем.
// ФОТО: впишите в photo ссылку/импорт фото по порядку 1–8. Пока фото нет — показывается серая рамка.
// Ширина карточки в процентах, страница не прокручивается вбок.
export const HISTORY: {photo: string;caption: string;}[] = [
{ photo: "/magnific_.-.-.-img1-img2-img3-img4_cpl673A0eP.png", caption: "Каталог «История в Поклон.ру»: классические формы, арки, кресты и эксклюзивные проекты" },
{ photo: "", caption: "Выставочный стенд: часовня, арки и стелы" },
{ photo: "", caption: "Церковь и кресты из гранита" },
{ photo: "", caption: "Стенд с мемориальным комплексом" },
{ photo: "", caption: "Арка на колоннах «Врата в рай»" },
{ photo: "", caption: "Часовня из гранита Blue Pearl" },
{ photo: "", caption: "Белый мраморный крест с резьбой" },
{ photo: "", caption: "Чёрная гранитная часовня с куполом" },
{ photo: "", caption: "Выставка «Некрополь», ВВЦ, 2011" }];


export function HistoryGallery() {
  return (
    <section aria-labelledby="n-history" className="space-y-3" style={{ minWidth: 0 }}>
      <h2 id="n-history" className="text-center text-2xl font-extrabold tracking-tight text-slate-900">Наше Производство, Склад и Выставки готовой продукции</h2>
      <p className="text-center text-xs text-slate-500">Участник отраслевых выставок «Некрополь» и «Экспокамень»</p>
      <div
        className="flex gap-3 overflow-x-auto pb-2"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch", maxWidth: "100%" }}>
        
        {HISTORY.map((p, i) =>
        <figure key={i} className="m-0 shrink-0" style={{ width: "85%", scrollSnapAlign: "start" }}>
            {p.photo ?
          <img src={p.photo} alt={p.caption} loading="lazy" className="block w-full" style={{ height: 260, objectFit: "cover", borderRadius: 12 }} /> :

          <div className="grid w-full place-items-center bg-slate-200 text-xs text-slate-500" style={{ height: 260, borderRadius: 12 }}>
                Фото {i + 1}
              </div>
          }
            <figcaption className="mt-1.5 text-xs leading-snug text-slate-500">{p.caption}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}