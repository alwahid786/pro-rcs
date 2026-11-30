import hashems from "@/assets/imgs/clients/logo-1.png";
import samis from "@/assets/imgs/clients/logo-2.png";
import sarouja from "@/assets/imgs/clients/logo-3.png";
import draft from "@/assets/imgs/clients/logo-4.png";
import mezaj from "@/assets/imgs/clients/logo-5.png";
import breadShop from "@/assets/imgs/clients/logo-6.png";
import zos from "@/assets/imgs/clients/logo-7.png";
import shibam from "@/assets/imgs/clients/logo-8.png";
import type { StaticImageData } from "next/image";

export type ClientLogo = {
  name: string;
  // no src = placeholder slot until the logo file is added
  src?: StaticImageData;
};

export type TrackRecordStat = {
  value: string;
  label: string;
};

export const trackRecordContent = {
  badge: "Track record",
  heading: "Restaurant brands across three markets trust us to grow.",
  description: "From neighborhood cafés in Dearborn to franchise locations in Montreal and Riyadh.",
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
  { name: "Tim Hortons Montreal" },
  { name: "Byrd's Hot Chicken" },
  { name: "Zo's", src: zos },
  { name: "Shibam Coffee", src: shibam },
  { name: "Haraz Coffee House" },
  { name: "House of Wings" },
  { name: "Draft Café", src: draft },
  { name: "Mezaj Coffee", src: mezaj },
  { name: "Dallah" },
  { name: "Stack It NYC" },
  { name: "The Bread Shop", src: breadShop },
  { name: "Shaghaf" },
  { name: "Greenland Market" },
  { name: "China Town in Somerset Collection" },
  { name: "Al Bait" },
];
