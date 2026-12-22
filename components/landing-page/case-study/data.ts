import byrds from "@/assets/imgs/clients/byrds.webp";
import dallah from "@/assets/imgs/clients/dallah.webp";
import draft from "@/assets/imgs/clients/draft.webp";
import haraz from "@/assets/imgs/clients/haraz.webp";
import samis from "@/assets/imgs/clients/samis.webp";
import shibam from "@/assets/imgs/clients/shibam.webp";
import zos from "@/assets/imgs/clients/zos.svg";
import type { MulticolorHeading } from "@/components/ui/Heading";
import type { StaticImageData } from "next/image";

export type CaseStudyStat = {
  value: string;
  label: string;
};

export type CaseStudy = {
  brand: string;
  logo: StaticImageData;
  meta: string;
  headline: string;
  story: string;
  quote: string;
  attribution: string;
  stats: CaseStudyStat[];
};

// [#] and [bracketed] text are placeholders until each client approves real numbers and quotes.
const supplyStats: CaseStudyStat[] = [
  { value: "[#]%", label: "Lower cost of goods" },
  { value: "[#]", label: "Vendors consolidated" },
  { value: "[#]", label: "Locations on the same agreement" },
];

const franchiseStats: CaseStudyStat[] = [
  { value: "[#]", label: "Franchised locations opened" },
  { value: "[#] mo", label: "From first call to first franchisee" },
  { value: "[#]%", label: "Food cost reduction via supply agreements" },
];

const placeholderQuote = "“[Short quote from the owner, approved by them.]”";

export const caseStudyContent = {
  badge: "Case studies",
  heading: { prefix: "Restaurant brands we've", highlight: "served." } satisfies MulticolorHeading,
  studies: [
    {
      brand: "Haraz Coffee House",
      logo: haraz,
      meta: "Yemeni coffee · Dearborn, MI · Since 2021",
      headline: "From one Dearborn café to a national franchise.",
      story:
        "Haraz pours Yemeni coffee and spiced Adeni chai, with beans bought from farmers in Yemen. What began as a single neighborhood café is now run by franchise owners across the U.S.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Haraz Coffee House",
      stats: supplyStats,
    },
    {
      brand: "Byrd's Hot Chicken",
      logo: byrds,
      meta: "Nashville hot chicken · Anaheim, CA",
      headline: "Nashville heat, made halal in California.",
      story:
        "Sandwiches, tenders and loaded fries, all built around halal hot chicken. Local franchisees have taken the brand from Anaheim to the Midwest and Florida.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Byrd's Hot Chicken",
      stats: franchiseStats,
    },
    {
      brand: "Shibam Coffee Co.",
      logo: shibam,
      meta: "Yemeni coffee · Dearborn, MI · Since 2022",
      headline: "An ancient Yemeni city, in a coffee cup.",
      story:
        "Named after the walled city of Shibam. Its franchise cafés serve highland coffee, cardamom teas and rich desserts late into the evening.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Shibam Coffee Co.",
      stats: supplyStats,
    },
    {
      brand: "Zo's Good Burger",
      logo: zos,
      meta: "Halal burgers · Dearborn, MI · Since 2013",
      headline: "It all started inside a gas station.",
      story:
        "Three brothers began flipping burgers for hungry locals at a gas station. The menu is still fully halal, and the name is now known across Metro Detroit.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Zo's Good Burger",
      stats: franchiseStats,
    },
    {
      brand: "Amo Sami's Shawarma",
      logo: samis,
      meta: "Lebanese street food · Metro Detroit, MI",
      headline: "A family food truck that became a franchise.",
      story:
        "Crispy, Beirut style shawarma, led by the signature Amo Sami sandwich. The family has grown it from one truck to locations around Metro Detroit.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Amo Sami's Shawarma",
      stats: supplyStats,
    },
    {
      brand: "Dellah Coffee & Brunch House",
      logo: dallah,
      meta: "Coffee & brunch · Dearborn, MI",
      headline: "Yemeni and American breakfast, one table.",
      story:
        "Two sisters and their family created a place where shakshuka sits next to pistachio pancakes, with traditional Yemeni coffee poured alongside.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Dellah Coffee & Brunch House",
      stats: franchiseStats,
    },
    {
      brand: "Draft Café",
      logo: draft,
      meta: "Specialty coffee · Riyadh, KSA · Since 2017",
      headline: "Where design matters as much as the coffee.",
      story: "Founded by Wadha AlRashid, this Riyadh café chain gives its interiors the same care as its cups.",
      quote: placeholderQuote,
      attribution: "[Name], [Title], Draft Café",
      stats: supplyStats,
    },
  ] satisfies CaseStudy[],
};
