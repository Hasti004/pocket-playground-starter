import lion from "@/assets/gir.png.asset.json";
import leopard from "@/assets/leopard.jpg";
import peacock from "@/assets/peacock.jpg";
import river from "@/assets/river.jpg";
import lioness from "@/assets/lioness.jpg";
import sambar from "@/assets/sambar.jpg";
import nilgai from "@/assets/nilgai.jpg";
import owlet from "@/assets/owlet.jpg";
import jackal from "@/assets/jackal.jpg";
import lionWalk from "@/assets/lion-walk.jpg";

export type Scene = { id: string; img: string; en: string; gu: string; factEn: string; factGu: string };
export const scenes: Scene[] = [
  { id: "lion", img: lion.url, en: "Asiatic Lion", gu: "એશિયાઈ સિંહ", factEn: "Gir is the only wild home of Asiatic lions on Earth!", factGu: "ગીર પૃથ્વી પર એશિયાઈ સિંહોનું એકમાત્ર જંગલી ઘર છે!" },
  { id: "leopard", img: leopard, en: "Indian Leopard", gu: "દીપડો", factEn: "Leopards love to rest high up in trees.", factGu: "દીપડાને ઝાડ પર ઊંચે આરામ કરવો ગમે છે." },
  { id: "peacock", img: peacock, en: "Peacock & Chital", gu: "મોર અને ચિતલ", factEn: "The peacock is India's national bird.", factGu: "મોર ભારતનું રાષ્ટ્રીય પક્ષી છે." },
  { id: "river", img: river, en: "Mugger & Langurs", gu: "મગર અને વાંદરા", factEn: "Mugger crocodiles bask on warm river rocks.", factGu: "મગર નદીના ગરમ પથ્થરો પર તડકો લે છે." },
  { id: "lioness", img: lioness, en: "Lioness & Cubs", gu: "સિંહણ અને બચ્ચાં", factEn: "Lionesses do most of the hunting for the pride.", factGu: "સિંહણો ટોળા માટે મોટાભાગનો શિકાર કરે છે." },
  { id: "sambar", img: sambar, en: "Sambar Deer", gu: "સાબર", factEn: "The sambar is India's largest deer.", factGu: "સાબર ભારતનું સૌથી મોટું હરણ છે." },
  { id: "nilgai", img: nilgai, en: "Nilgai", gu: "નીલગાય", factEn: "The name nilgai means 'blue cow'.", factGu: "નીલગાય નામનો અર્થ 'વાદળી ગાય' થાય છે." },
  { id: "owlet", img: owlet, en: "Owlets & Flycatcher", gu: "ચીબરી અને દૂધરાજ", factEn: "Spotted owlets live in tree hollows and wake up at dusk.", factGu: "ચીબરી ઝાડની બખોલમાં રહે છે અને સાંજે જાગે છે." },
  { id: "jackal", img: jackal, en: "Jackal & Wild Boar", gu: "શિયાળ અને જંગલી ભૂંડ", factEn: "Golden jackals call out together at sunset.", factGu: "શિયાળ સાંજ પડતાં સાથે મળીને અવાજ કરે છે." },
  { id: "lion-walk", img: lionWalk, en: "King of Gir", gu: "ગીરનો રાજા", factEn: "A lion's roar can be heard up to 8 km away.", factGu: "સિંહની ગર્જના ૮ કિલોમીટર દૂર સુધી સંભળાય છે." },
];

/** Shuffle pick: a random picture index that is never the one just played. */
export function pickScene(current: number, count: number = scenes.length, rnd: () => number = Math.random): number {
  if (count <= 1) return 0;
  if (current < 0 || current >= count) return Math.min(count - 1, Math.floor(rnd() * count));
  const r = Math.min(count - 2, Math.floor(rnd() * (count - 1)));
  return r >= current ? r + 1 : r;
}
