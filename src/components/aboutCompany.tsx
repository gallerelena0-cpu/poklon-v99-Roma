import React from "react";
import { HistoryGallery } from "./historyGallery";

// «О компании» — текст Лены дословно (присланный 26.10). Фото выставок добавляются отдельно.
const POINTS = [
{
  title: "Прямые поставки и собственный импорт",
  text: "Работаем без посредников, привозя лучший черный габбро-диабаз, благородный Absolute Black и цветные граниты (Bahama Blue, Aurora, Imperial Red и др.) с ведущих мировых месторождений."
},
{
  title: "Производство и складской комплекс",
  text: "Наличие собственного производства и просторных складов позволяет нам контролировать каждый этап создания памятников, поддерживать постоянный запас заготовок и выполнять заказы в строгом соответствии с договором."
},
{
  title: "Полный цикл «под ключ»",
  text: "От детальной 3D-визуализации и изготовления до бережной доставки и профессионального монтажа (включая гранитный цоколь, облицовку, брусчатку и установку памятников) на всех кладбищах Москвы и Подмосковья."
}];


export function AboutCompany() {
  return (
    <>
    <section
        id="n-about"
        aria-labelledby="n-about-h"
        className="scroll-mt-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        style={{ minWidth: 0 }}>
        
      <div>
        <h2 id="n-about-h" className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
          О компании «Тримстрой»
        </h2>
        <p className="mt-2 text-sm font-semibold leading-snug" style={{ color: "#A8843F" }}>
          Более 20 лет опыта, собственного производства и многолетнего участия в главных отраслевых выставках
        </p>
      </div>

      <p className="text-sm leading-relaxed text-slate-700">
        Мы работаем в сфере мемориальной архитектуры с 2003 года. За это время компания прошла путь от первых поставок до
        крупного предприятия полного цикла, которому доверяют тысячи клиентов по всей Москве и Московской области.
      </p>

      <div>
        <h3 className="text-base font-bold text-slate-900">Многолетнее признание и масштаб</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
          Наш опыт и качество продукции подтверждены годами непрерывной работы и регулярным участием в крупнейших профильных
          выставках страны — «Некрополь» и «Экспокамень» (с 2007 по 2015 гг.). На этих площадках мы всегда представляли
          передовые образцы мемориального искусства, эксклюзивные резные комплексы и элитные породы натурального камня.
        </p>
      </div>

      <ul className="space-y-3">
        {POINTS.map((p) =>
          <li key={p.title} className="rounded-xl bg-slate-50 p-3.5" style={{ borderLeft: "3px solid #C9A45C" }}>
            <h4 className="text-sm font-bold text-slate-900">{p.title}</h4>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{p.text}</p>
          </li>
          )}
      </ul>

      <blockquote
          className="m-0 py-1 pl-4 text-[15px] italic leading-relaxed text-slate-800"
          style={{ borderLeft: "3px solid #C9A45C" }}>
          
        «Мы создаем долговечные мемориалы, в которых сочетаются строгая геометрия, безупречная полировка камня и искреннее
        уважение к памяти о ваших близких».
      </blockquote>
    </section>

    {/* Галерея фото выставок — сразу под текстом «О компании» */}
    <HistoryGallery />
    </>);

}