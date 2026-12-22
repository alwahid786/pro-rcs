import byrds from "@/assets/imgs/clients/byrds.webp";
import dallah from "@/assets/imgs/clients/dallah.webp";
import diyarAlSham from "@/assets/imgs/clients/diyar-al-sham.webp";
import draft from "@/assets/imgs/clients/draft.webp";
import greenland from "@/assets/imgs/clients/greenland.webp";
import haraz from "@/assets/imgs/clients/haraz.webp";
import hashems from "@/assets/imgs/clients/hashems.webp";
import houseOfWings from "@/assets/imgs/clients/house-of-wings.webp";
import mezaj from "@/assets/imgs/clients/mezaj.webp";
import samis from "@/assets/imgs/clients/samis.webp";
import sarouja from "@/assets/imgs/clients/sarouja.webp";
import shaghaf from "@/assets/imgs/clients/shaghaf.webp";
import shibam from "@/assets/imgs/clients/shibam.webp";
import somerset from "@/assets/imgs/clients/somerset.webp";
import timHortons from "@/assets/imgs/clients/tim-hortons.webp";
import breadShop from "@/assets/imgs/clients/bread-shop.svg";
import stackItNyc from "@/assets/imgs/clients/stack-it-nyc.svg";
import zos from "@/assets/imgs/clients/zos.svg";
import type { StaticImageData } from "next/image";

export type ClientLogo = {
  name: string;
  src: StaticImageData;
};

export type TrackRecordStat = {
  value: string;
  label: string;
};

export const trackRecordContent = {
  badge: "Track record",
  heading: { prefix: "Restaurant brands across three markets", highlight: "trust us", suffix: "to grow." },
  description: [
    "From neighborhood cafés in Dearborn to franchise locations in Montreal and Riyadh.",
    "We also support franchise growth beyond development by helping clients structure and execute their franchise sales strategy, ensuring they attract and onboard the right partners for long term success.",
  ],
  stats: [
    { value: "20+", label: "Years in restaurant & franchise operations" },
    { value: "75+", label: "Restaurant brands served" },
    { value: "25+", label: "U.S. states" },
    { value: "100+", label: "National & international suppliers" },
  ] satisfies TrackRecordStat[],
};

// Order matches the design's logo wall.
export const clientLogos: ClientLogo[] = [
  { name: "Hashem's", src: hashems },
  { name: "Samis Shawarma", src: samis },
  { name: "Sarouja", src: sarouja },
  { name: "Tim Hortons Montreal", src: timHortons },
  { name: "Byrd's Hot Chicken", src: byrds },
  { name: "Zo's Good Burger", src: zos },
  { name: "Shibam Coffee", src: shibam },
  { name: "Haraz Coffee House", src: haraz },
  { name: "House of Wings", src: houseOfWings },
  { name: "Draft Café", src: draft },
  { name: "Mezaj Coffee", src: mezaj },
  { name: "Dallah", src: dallah },
  { name: "Stack It NYC", src: stackItNyc },
  { name: "The Bread Shop", src: breadShop },
  { name: "Shaghaf", src: shaghaf },
  { name: "Greenland Market", src: greenland },
  { name: "China Town in Somerset Collection", src: somerset },
  { name: "Diyar Al Sham", src: diyarAlSham },
];
