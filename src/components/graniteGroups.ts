import { GRANITES } from "./mobileData";
import { PHOTO_GABBRO } from "./granitePhotos1";
import { PHOTO_ABSOLUTE_BLACK } from "./granitePhotos3";
import { PHOTO_BLACK_GALAXY } from "./granitePhotos2";
import { PHOTO_IMPERIAL_RED } from "./granitePhotos4";
import { PHOTO_ROMANTIC_RED } from "./granitePhotos5";
import { PHOTO_AURORA } from "./granitePhotos6";
import { PHOTO_LEZNIKI } from "./granitePhotos7";
import { PHOTO_VINGA } from "./granitePhotos8";
import { PHOTO_BALTIC_GREEN } from "./granitePhotos9";
import { PHOTO_EVEN_GREEN } from "./granitePhotos10";
import { PHOTO_MASLOV } from "./granitePhotos11";
import { PHOTO_CHINA_GREEN } from "./granitePhotos12";
import { PHOTO_BAHAMA_BLUE } from "./granitePhotos13";
import { PHOTO_BLUE_PEARL } from "./granitePhotos14";
import { PHOTO_LABRADOR } from "./granitePhotos15";
import { PHOTO_EMERALD_PEARL } from "./granitePhotos16";
import { PHOTO_KURU_GREY } from "./granitePhotos17";
import { PHOTO_SIBIR } from "./granitePhotos18";
import { PHOTO_POKOST } from "./granitePhotos19";
import { PHOTO_MANSUR } from "./granitePhotos20";
import { PHOTO_G614 } from "./granitePhotos21";
import { PHOTO_KOELGA } from "./granitePhotos22";
import { PHOTO_SUNSET } from "./granitePhotos23";
import { PHOTO_DYMOV } from "./granitePhotos24";
import { PHOTO_TAN_BROWN } from "./granitePhotos25";

// ======================================================================
// «ФОТО ГРАНИТА» ПО ЦВЕТАМ (мобильная главная).
// Образцы берутся из GRANITES (mobileData.tsx) + новые ниже.
// Чтобы перенести камень в другую группу — переставьте его название.
// ======================================================================

type Granite = {name: string;grad: string;photo?: string;note?: string;};

// Подписи для увеличенного просмотра: страна добычи · особенность.
// Особенности — из каталога (меню ☰); страны — проверить у Романа.
// photo — ссылка на настоящее фото образца (когда будет), иначе показывается цвет.
const INFO: Record<string, {note: string;photo?: string;}> = {
  "Габбро-диабаз": { note: "Россия, Карелия · черный гранит", photo: PHOTO_GABBRO },
  "Absolute Black": { note: "Индия · глубокий черный гранит", photo: PHOTO_ABSOLUTE_BLACK },
  "Imperial Red": { note: "Индия · красный гранит", photo: PHOTO_IMPERIAL_RED },
  "Romantic Red": { note: "Красный гранит", photo: PHOTO_ROMANTIC_RED },
  "Aurora Indian": { note: "Индия · мультицветной гранит", photo: PHOTO_AURORA },
  "Лезниковский": { note: "Украина · красный гранит", photo: PHOTO_LEZNIKI },
  "Винга": { note: "Россия · красный гранит", photo: PHOTO_VINGA },
  "Baltic Green": { note: "Финляндия · зеленый гранит", photo: PHOTO_BALTIC_GREEN },
  "Bahama Blue": { note: "Индия · голубой гранит", photo: PHOTO_BAHAMA_BLUE },
  "Лабрадорит": { note: "Украина · темно-синий мерцающий", photo: PHOTO_LABRADOR },
  "Tan Brown": { note: "Индия · коричневый гранит", photo: PHOTO_TAN_BROWN },
  "Дымовский": { note: "Украина · коричневый гранит", photo: PHOTO_DYMOV },
  "G614": { note: "Китай · светлый гранит «соль-перец»", photo: PHOTO_G614 },
  "Sunset Gold": { note: "Китай, G682 · желтый гранит", photo: PHOTO_SUNSET },
  "Мансуровский": { note: "Россия, Башкирия · светлый гранит", photo: PHOTO_MANSUR },
  "Мрамор Коелга": { note: "Россия, Челябинская обл. · белый мрамор", photo: PHOTO_KOELGA },
  "Kuru Grey": { note: "Финляндия · серый гранит", photo: PHOTO_KURU_GREY },
  "Сибирский": { note: "Россия · серый гранит", photo: PHOTO_SIBIR },
  "Black Galaxy": { note: "Индия · мерцающий черный гранит", photo: PHOTO_BLACK_GALAXY },
  "Even Green": { note: "Зеленый гранит", photo: PHOTO_EVEN_GREEN },
  "China Green": { note: "Китай · зеленый гранит", photo: PHOTO_CHINA_GREEN },
  "Масловский": { note: "Украина · зеленый гранит", photo: PHOTO_MASLOV },
  "Покостовский": { note: "Украина · серый гранит", photo: PHOTO_POKOST },
  "Emerald Pearl": { note: "Норвегия · сине-зеленый мерцающий", photo: PHOTO_EMERALD_PEARL },
  "Blue Pearl": { note: "Норвегия · серый мерцающий", photo: PHOTO_BLUE_PEARL }
};

// Новые образцы (нет в общем списке)
const EXTRA: Granite[] = [
{ name: "Sunset Gold", grad: "from-[#ecd9b8] via-[#d4bb90] to-[#a98b60]" },
{ name: "Black Galaxy", grad: "from-[#2b2a27] via-[#121212] to-black" },
{ name: "Even Green", grad: "from-[#41604a] to-[#18281d]" },
{ name: "China Green", grad: "from-[#5d7158] to-[#2b3828]" },
{ name: "Масловский", grad: "from-[#52704c] via-[#3a5036] to-[#1e2b1c]" },
{ name: "Kuru Grey", grad: "from-[#7c7f84] to-[#45484c]" },
{ name: "Сибирский", grad: "from-[#94969a] to-[#56585c]" },
{ name: "Emerald Pearl", grad: "from-[#2a3a4a] via-[#162230] to-[#0b1118]" },
{ name: "Винга", grad: "from-[#b8705f] via-[#9b5546] to-[#6b3a30]" }];


const GROUPS: {title: string;names: string[];}[] = [
{ title: "Черные граниты", names: ["Габбро-диабаз", "Absolute Black", "Black Galaxy"] },
{ title: "Красные граниты", names: ["Imperial Red", "Romantic Red", "Aurora Indian", "Лезниковский", "Винга"] },
{ title: "Зеленые граниты", names: ["Baltic Green", "Even Green", "China Green", "Масловский"] },
{ title: "Синие граниты", names: ["Bahama Blue", "Лабрадорит", "Emerald Pearl"] },
{ title: "Коричневые граниты", names: ["Tan Brown", "Дымовский"] },
{ title: "Белые и желтые граниты", names: ["G614", "Sunset Gold", "Мансуровский", "Мрамор Коелга"] },
{ title: "Серые граниты", names: ["Kuru Grey", "Сибирский", "Покостовский", "Blue Pearl"] }];


const ALL: Granite[] = [...GRANITES, ...EXTRA];

export const GRANITE_GROUPS: {title: string;items: Granite[];}[] = GROUPS.map((g) => ({
  title: g.title,
  items: g.names.
  map((n) => ALL.find((x) => x.name === n)).
  filter((x): x is Granite => !!x).
  map((x) => ({ ...x, ...INFO[x.name] }))
}));